# 🐛 Guia de Debug - Edu App

## 📱 Visualizando Logs no Android

### **Opção 1: Scripts npm (Mais fácil)**

Agora você pode usar estes comandos:

```bash
# Ver logs do React Native e Expo
npm run logs

# Ver apenas erros
npm run logs:errors

# Limpar logs antigos
npm run logs:clear

# Ver logs do app
npm run logs:app
```

### **Opção 2: Comandos ADB diretos**

```bash
# Ver todos os logs
adb logcat

# Ver apenas erros
adb logcat *:E

# Ver erros e warnings
adb logcat *:W

# Limpar logs e começar do zero
adb logcat -c && adb logcat

# Filtrar por React Native
adb logcat | grep -i "ReactNative"

# Filtrar por JavaScript
adb logcat | grep -i "JS"

# Ver logs da API (com os novos interceptors)
adb logcat | grep -E "📤|✅|❌"
```

### **Opção 3: Metro Bundler (Terminal do Expo)**

Quando você roda `npm start`, pode pressionar:

- **`j`** - Abre Chrome DevTools para debug
- **`r`** - Recarrega o app
- **`d`** - Abre menu de desenvolvimento no emulador
- **`c`** - Limpa cache do Metro

### **Opção 4: Menu de Desenvolvimento no App**

No emulador Android:
1. Pressione **Ctrl + M** (ou **Cmd + M** no Mac)
2. Selecione **"Debug"** para abrir Chrome DevTools
3. Ou selecione **"Toggle Element Inspector"** para inspecionar elementos

### **Opção 5: Chrome DevTools (Debug completo)**

1. No terminal do Metro, pressione **`j`**
2. Ou abra: `chrome://inspect` no Chrome
3. Clique em **"inspect"** no dispositivo detectado
4. Veja os logs na aba **Console**

### **Opção 6: React Native Debugger (Standalone)**

```bash
# Instalar
brew install --cask react-native-debugger

# Abrir
open "rndebugger://set-debugger-loc?host=localhost&port=8081"
```

### **Opção 7: Flipper (Recomendado pela Meta)**

```bash
# Instalar
brew install --cask flipper

# Abrir e ele detectará seu app automaticamente
open -a Flipper
```

## 🔍 Debug da API

Com as alterações feitas em `src/services/api.ts`, agora você verá automaticamente:

- 📤 **Requests** enviados (método, URL, dados)
- ✅ **Responses** bem-sucedidas (URL, status, dados)
- ❌ **Erros** detalhados (URL, status, mensagem, dados)

### Exemplo de logs que você verá:

```
📤 Request: POST /auth/login
📤 Data: { email: "user@example.com", password: "***" }
✅ Response: /auth/login 200
✅ Data: { token: "eyJ...", user: {...} }

// Ou em caso de erro:
❌ API Error: /auth/login
❌ Status: 401
❌ Message: Request failed with status code 401
❌ Response Data: { message: "Invalid credentials" }
```

## 🚨 Problemas Comuns

### 1. "localhost" não funciona no Android

**Problema:** Android emulador não consegue acessar `localhost:3000`

**Solução:** Use o IP da máquina ou `10.0.2.2` (IP especial do emulador):

```typescript
// src/services/api.ts
export const api = axios.create({
  baseURL: 'http://10.0.2.2:3000', // Android emulador
  // OU
  baseURL: 'http://192.168.1.X:3000', // Substitua X pelo seu IP local
})
```

Para descobrir seu IP:
```bash
# Mac/Linux
ifconfig | grep "inet " | grep -v 127.0.0.1

# Windows
ipconfig | findstr IPv4
```

### 2. ADB não encontrado

**Solução:**
```bash
# Mac
brew install android-platform-tools

# Ou adicione ao PATH:
export PATH=$PATH:~/Library/Android/sdk/platform-tools
```

### 3. Emulador não detectado

```bash
# Listar dispositivos conectados
adb devices

# Se não aparecer nada:
adb kill-server
adb start-server
adb devices
```

### 4. App não atualiza

```bash
# No terminal do Metro
# Pressione: r (reload)
# Ou: Shift + r (reload completo)

# Ou limpar cache:
npm start -- --clear
```

### 5. Erro de permissão de câmera

Verifique se adicionou as permissões no `app.json`:

```json
{
  "expo": {
    "plugins": [
      [
        "expo-camera",
        {
          "cameraPermission": "Allow $(PRODUCT_NAME) to access your camera"
        }
      ]
    ]
  }
}
```

## 📊 Logs Mais Detalhados

Se quiser logs ainda mais detalhados, adicione em qualquer componente:

```typescript
// Ver todas as props recebidas
console.log('Component Props:', JSON.stringify(props, null, 2))

// Ver estado
console.log('State:', { user, loading, error })

// Marcar pontos importantes
console.log('🔵 Iniciando login...')
console.log('🟢 Login bem-sucedido!')
console.log('🔴 Erro no login:', error)

// Stack trace de erro
console.error('Error:', error)
console.error('Stack:', error.stack)
```

## 🎯 Debug no VSCode

Crie `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Attach to packager",
      "cwd": "${workspaceFolder}",
      "type": "reactnative",
      "request": "attach"
    }
  ]
}
```

## 🔧 Ferramentas Úteis

### Reactotron

```bash
# Instalar
npm install --dev reactotron-react-native

# Usar em qualquer lugar do código:
console.tron.log('Hello from Reactotron!')
```

### React Query DevTools (para Web)

```bash
npm install @tanstack/react-query-devtools
```

## 📝 Dicas Finais

1. **Sempre use console.log** para debug rápido
2. **Use console.error** para erros
3. **Use console.warn** para avisos
4. **Use emojis** nos logs para identificar rapidamente (📤 ✅ ❌ 🔵 🟢 🔴)
5. **Remova logs de produção** ou use uma lib como `react-native-logs`
6. **Use React Query DevTools** para debug de requisições
7. **Mantenha o terminal do Metro sempre visível**

## 🎬 Workflow Recomendado

```bash
# Terminal 1: Backend
cd education-api
npm run start:dev

# Terminal 2: Frontend
cd edu-app
npm start

# Terminal 3: Logs do Android
cd edu-app
npm run logs

# Ou apenas ver erros:
npm run logs:errors
```

Agora você tem controle total dos logs! 🚀
