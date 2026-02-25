# 🔍 Debug: Navegação não funciona

## ❌ Erro atual:
```
ERROR  The action 'NAVIGATE' with payload {"name":"QuestionsScreen","params":{"subcategoryId":158}} was not handled by any navigator.
```

## 🎯 Causa Provável:
O app foi iniciado ANTES das mudanças no `QuestionsStack.tsx` serem salvas. O Metro Bundle está com código antigo em cache.

## ✅ Solução Definitiva:

### Passo 1: Parar TUDO
```bash
# No terminal onde o Metro está rodando, pressione Ctrl + C

# OU mate todos os processos Expo/Node
pkill -f expo
pkill -f node
```

### Passo 2: Limpar cache COMPLETO
```bash
cd edu-app

# Limpar cache do Metro
rm -rf .expo
rm -rf node_modules/.cache

# Limpar cache do watchman (se instalado)
watchman watch-del-all 2>/dev/null || true
```

### Passo 3: Reiniciar com cache limpo
```bash
npm start -- --clear
```

### Passo 4: No emulador
Quando o app abrir, pressione:
- **`R`** (Shift + R) para reload completo
- OU **`d`** para abrir menu → "Reload"

---

## 🔧 Solução Alternativa (Se ainda não funcionar):

Se mesmo assim não funcionar, o problema pode ser com a forma de importação. Vamos usar outra abordagem:

### Opção A: Trocar o import do QuestionsScreen

Edite `src/navigations/QuestionsStack.tsx`:

```typescript
// TROCAR ISSO:
import QuestionsScreen from '../screens/questions/QuestionsScreen'

// POR ISSO:
import QuestionsScreen from '../screens/questions/QuestionsScreen.tsx'
```

### Opção B: Verificar se o arquivo existe

```bash
cd edu-app
ls -la src/screens/questions/QuestionsScreen.tsx
```

Se não existir, o arquivo pode estar nomeado diferente.

### Opção C: Re-exportar corretamente

Certifique-se que `QuestionsScreen.tsx` exporta como default:

```typescript
// No final do arquivo deve ter:
export default function QuestionsScreen() {
  // ... código
}
```

---

## 📱 Verificação Final

Depois de reiniciar tudo, teste este fluxo:

1. ✅ Abrir app
2. ✅ Tab "Solução" (deve mostrar Categorias)
3. ✅ Clicar em "História"
4. ✅ Deve aparecer "História Geral" e "História do Brasil"
5. ✅ Clicar em "História Geral"
6. ✅ **DEVE ABRIR A LISTA DE QUESTÕES** ← Aqui está o problema

---

## 🚨 Se AINDA não funcionar:

Me avise e vou criar uma solução alternativa usando uma estrutura de navegação diferente.

Possíveis alternativas:
1. Usar `navigation.push` ao invés de `navigate`
2. Mudar a estrutura do stack
3. Usar navigation prop tipada
