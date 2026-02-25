# Edu App

Aplicativo mobile para plataforma educacional com resolução de questões, correção de redações por IA e assistente virtual.

## 🚀 Tecnologias

- **React Native** - Framework mobile
- **Expo** - Toolchain e SDK
- **TypeScript** - Linguagem tipada
- **React Navigation** - Navegação (Stack + Bottom Tabs)
- **Zustand** - Gerenciamento de estado
- **React Query** - Gerenciamento de requisições HTTP
- **NativeWind** - Tailwind CSS para React Native
- **React Hook Form + Zod** - Validação de formulários
- **Expo Camera** - Câmera e galeria de fotos

## 📋 Pré-requisitos

- Node.js 18+
- npm ou yarn
- Expo CLI (instalado automaticamente)
- Para iOS: Xcode (Mac)
- Para Android: Android Studio ou dispositivo físico
- Backend rodando ([education-api](../education-api/README.md))

## 🔧 Instalação e Configuração

### 1. Instale as dependências

```bash
cd edu-app
npm install
```

### 2. Configure a URL da API

Edite o arquivo `src/services/api.ts` e configure a URL do backend:

```typescript
const api = axios.create({
  baseURL: 'http://localhost:3000', // ou o IP da sua máquina
});
```

**Para testar em dispositivo físico:**
- Substitua `localhost` pelo IP da sua máquina na rede local
- Exemplo: `http://192.168.1.100:3000`

### 3. Inicie o aplicativo

```bash
# Inicia o servidor Expo
npm start

# Ou diretamente para Android
npm run android

# Ou diretamente para iOS (apenas Mac)
npm run ios

# Ou para Web
npm run web
```

### 4. Leia o QR Code

- No terminal, escaneie o QR Code com o app Expo Go
- **iOS**: Use a câmera nativa
- **Android**: Use o app Expo Go

## 📦 Scripts Disponíveis

```bash
npm start          # Inicia o servidor Expo
npm run android    # Abre no emulador/dispositivo Android
npm run ios        # Abre no simulador iOS (Mac apenas)
npm run web        # Abre no navegador web
```

## 📱 Estrutura do App

### Navegação Principal (Bottom Tabs)

1. **🏠 Início (Home)**
   - Tela principal
   - Acesso rápido às funcionalidades

2. **📚 Solução (Questions)**
   - Navegar por categorias
   - Navegar por subcategorias
   - Ver detalhes da questão
   - Resolver questões
   - Revisar questões erradas

3. **✍️ Redação (Essay)**
   - Dicas de como fotografar
   - Tirar foto da redação
   - Enviar para correção
   - Ver feedback da IA

4. **👤 Perfil (Profile)**
   - Dados do usuário
   - Alterar senha
   - Configurações

### Funcionalidades Implementadas

- ✅ Autenticação (Login/Cadastro)
- ✅ Navegação por categorias e subcategorias
- ✅ Visualização de questões
- ✅ Resolução de questões
- ✅ Correção de redações por IA
- ✅ Assistente virtual (chat com IA)
- ✅ Gerenciamento de perfil

## 🗂️ Estrutura de Pastas

```
src/
├── components/          # Componentes reutilizáveis
├── design/             # Tema e constantes de design
├── hooks/              # Custom hooks (React Query)
├── navigations/        # Configuração de navegação
├── screens/            # Telas do aplicativo
│   ├── home/
│   ├── signin/
│   ├── signup/
│   ├── questions/
│   ├── question-detail/
│   ├── solve-question/
│   ├── essay-tip/
│   ├── essay-photo/
│   ├── essay-solve/
│   ├── teacher-assistant/
│   └── profile/
├── services/           # Serviços de API
├── store/              # Zustand stores
├── types/              # TypeScript types
└── utils/              # Utilitários
```

## 🎨 Design

O app utiliza **NativeWind** (Tailwind CSS) para estilização:

```tsx
<View className="flex-1 bg-white p-4">
  <Text className="text-xl font-bold text-blue-600">
    Hello World
  </Text>
</View>
```

## 🔐 Autenticação

O app utiliza JWT para autenticação:
- Token armazenado no Zustand store
- Interceptor do Axios para adicionar token automaticamente
- Redirecionamento automático para login quando não autenticado

## 📸 Câmera e Galeria

Permissões necessárias:
- Câmera: Para tirar fotos de redações
- Galeria: Para selecionar fotos existentes

O app solicita permissões automaticamente quando necessário.

## 📝 TODO

- [ ] Ao fazer o cadastro fazer o login automático
- [ ] Resolver questão (menos matemática)
- [ ] Quando resolver a questão, salvar ela no banco
- [ ] Responder questão
- [ ] Revisar, mostrar questões que errou
- [ ] Fazer a primeira tela do Quiz
- [ ] Resolver questões do quiz
- [ ] Mostrar nota do quiz

## 🐛 Debug

### Ver logs do app
```bash
npx expo start --dev-client
```

### Limpar cache
```bash
npx expo start -c
```

### Rebuild
```bash
rm -rf node_modules
npm install
npx expo start -c
```

## 🔗 Backend

Este app se conecta ao backend [education-api](../education-api/README.md).

Certifique-se de que o backend está rodando antes de usar o app.

## 📱 Requisitos do Dispositivo

- iOS 13.0+
- Android 6.0+ (API 23+)

## 📄 Licença

Projeto privado - 85Labs
