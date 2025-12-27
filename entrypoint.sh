#!/bin/bash

export TZ=America/Sao_Paulo

# Funcao para mostrar ajuda
show_help() {
    echo "World Cup Bets API - Container Entrypoint"
    echo ""
    echo "Usage: docker run [OPTIONS] IMAGE [MODE] [ARGS...]"
    echo ""
    echo "Modos disponiveis:"
    echo "  api                    Inicia o servidor da API (padrao)"
    echo "  help                   Mostra esta ajuda"
    echo ""
    echo "Variaveis de ambiente:"
    echo "  APP_TYPE               Define o modo de execucao (api)"
    echo ""
    echo "Exemplos com argumentos:"
    echo "  docker run -e NODE_ENV=production image api"
    echo ""
    echo "Exemplos com variaveis de ambiente:"
    echo "  docker run -e APP_TYPE=api image"
}

# Funcao para executar API
run_api() {
    echo "Iniciando servidor da API..."
    exec npm run start
}

# Verifica se APP_TYPE esta definido
if [ -n "$APP_TYPE" ]; then
    MODE="$APP_TYPE"
elif [ $# -eq 0 ]; then
    echo "Nenhum modo especificado, iniciando API por padrao..."
    run_api
else
    # Processa o primeiro argumento (modo)
    MODE=$1
    shift
fi

case $MODE in
    api)
        run_api
        ;;
    help|--help|-h)
        show_help
        ;;
    *)
        echo "Erro: Modo '$MODE' nao reconhecido"
        echo ""
        show_help
        exit 1
        ;;
esac
