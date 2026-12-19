#!/bin/sh
set -eu

cd "$(dirname "$0")/.."

nome=manocchio-postgres
volume=manocchio-postgres-dados
arquivo_env=.env.development

if ! command -v container >/dev/null 2>&1; then
  printf '%s\n' 'Instale o Apple Container para iniciar o PostgreSQL local.' >&2
  exit 1
fi

if [ ! -e "$arquivo_env" ]; then
  volumes=$(container volume ls --quiet)
  if printf '%s\n' "$volumes" | grep -Fxq "$volume"; then
    printf '%s\n' 'Recupere o .env.development que contém as credenciais do banco existente.' >&2
    exit 1
  fi

  senha=$(openssl rand -hex 24)
  (
    umask 077
    set -C
    printf 'POSTGRES_HOST=127.0.0.1\nPOSTGRES_PORT=5433\nPOSTGRES_USER=manocchio\nPOSTGRES_DB=manocchio\nPOSTGRES_PASSWORD=%s\n' "$senha" > "$arquivo_env"
  )
fi

# Porta do Mac em que o banco fica disponível (POSTGRES_PORT no .env.development).
# Dentro do container o PostgreSQL sempre usa a 5432.
porta=$(sed -n 's/^POSTGRES_PORT=//p' "$arquivo_env" | tail -n 1)
porta=${porta:-5433}
case "$porta" in
  *[!0-9]*)
    printf 'POSTGRES_PORT inválida no %s: use só números (ex.: 5433).\n' "$arquivo_env" >&2
    exit 1
    ;;
esac

em_execucao=$(container ls --quiet)
if printf '%s\n' "$em_execucao" | grep -Fxq "$nome"; then
  printf 'O PostgreSQL local já está rodando em 127.0.0.1:%s.\n' "$porta"
  exit 0
fi

existentes=$(container ls --all --quiet)
if printf '%s\n' "$existentes" | grep -Fxq "$nome"; then
  # A porta e as credenciais ficam gravadas no container quando ele é criado.
  # Se o .env.development mudou depois disso, recrie o container (veja o README).
  exec container start "$nome"
fi

exec container run --detach \
  --name "$nome" \
  --env-file "$arquivo_env" \
  --publish "127.0.0.1:$porta:5432" \
  --volume "$volume:/var/lib/postgresql" \
  docker.io/library/postgres:19.0
