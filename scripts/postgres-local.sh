#!/bin/sh
set -eu

cd "$(dirname "$0")/.."

nome=manocchio-postgres
arquivo_env=.env.development

if ! command -v container >/dev/null 2>&1; then
  printf '%s\n' 'Instale o Apple Container para iniciar o PostgreSQL local.' >&2
  exit 1
fi

if [ ! -e "$arquivo_env" ]; then
  volumes=$(container volume ls --quiet)
  if printf '%s\n' "$volumes" | grep -Fxq manocchio-postgres-dados; then
    printf '%s\n' 'Recupere o .env.development que contém as credenciais do banco existente.' >&2
    exit 1
  fi

  senha=$(openssl rand -hex 24)
  (
    umask 077
    set -C
    printf 'POSTGRES_USER=manocchio\nPOSTGRES_DB=manocchio\nPOSTGRES_PASSWORD=%s\n' "$senha" > "$arquivo_env"
  )
fi

em_execucao=$(container ls --quiet)
if printf '%s\n' "$em_execucao" | grep -Fxq "$nome"; then
  printf '%s\n' 'O PostgreSQL local já está rodando em 127.0.0.1:5433.'
  exit 0
fi

existentes=$(container ls --all --quiet)
if printf '%s\n' "$existentes" | grep -Fxq "$nome"; then
  exec container start "$nome"
fi

exec container run --detach \
  --name "$nome" \
  --env-file "$arquivo_env" \
  --publish 127.0.0.1:5433:5432 \
  --volume manocchio-postgres-dados:/var/lib/postgresql \
  docker.io/library/postgres:19.0
