#!/bin/bash

# Script para visualizar logs do Android com cores

echo "🔍 Iniciando visualização de logs do Android..."
echo ""
echo "Opções:"
echo "1 - Ver todos os logs do React Native"
echo "2 - Ver apenas ERROS"
echo "3 - Ver apenas WARNINGS"
echo "4 - Ver logs da API (📤 ✅ ❌)"
echo "5 - Limpar logs e começar do zero"
echo ""
read -p "Escolha uma opção (1-5): " option

case $option in
  1)
    echo "📱 Mostrando logs do React Native e Expo..."
    adb logcat | grep -i --color=always -E "ReactNative|expo|JS"
    ;;
  2)
    echo "🔴 Mostrando apenas ERROS..."
    adb logcat *:E | grep -i --color=always -E "error|exception|crash"
    ;;
  3)
    echo "🟡 Mostrando WARNINGS e ERROS..."
    adb logcat *:W
    ;;
  4)
    echo "🌐 Mostrando logs da API..."
    adb logcat | grep -i --color=always -E "📤|✅|❌|Request|Response|API Error"
    ;;
  5)
    echo "🧹 Limpando logs antigos..."
    adb logcat -c
    echo "✅ Logs limpos! Mostrando novos logs..."
    adb logcat | grep -i --color=always -E "ReactNative|expo|JS"
    ;;
  *)
    echo "❌ Opção inválida!"
    exit 1
    ;;
esac
