# 🎯 QUICK REFERENCE - Setup Veloce

## ⚡ Se devi rifare tutto da zero (2 minuti):

### Opzione 1: Se hai NVM
```powershell
nvm install 22
nvm use 22.22.2
# Apri NUOVO terminale
npm install
npm run dev
```

### Opzione 2: Se NON hai NVM
```powershell
# Scarica da https://nodejs.org/ (versione 22 LTS)
# Dopo installazione:
npm install
npm run dev
```

---

## 📊 Stato Corrente (12 Maggio 2026)

| Componente | Versione | Status |
|-----------|----------|--------|
| Node.js | v22.22.2 | ✅ OK |
| npm | 10.9.0+ | ✅ OK |
| Vite | 7.3.3 | ✅ OK |
| React | 19.2.0 | ✅ OK |
| TypeScript | 5.8.3 | ✅ OK |

---

## 🔗 URL Accesso

```
Local:   http://localhost:8080/
Network: http://192.168.1.151:8080/
```

---

## 📁 File di Configurazione Principali

```
Diego/
├── package.json          ← Dipendenze e script
├── vite.config.ts       ← Build configuration
├── tsconfig.json        ← TypeScript config
├── tailwind.config.js   ← Tailwind CSS
├── eslint.config.js     ← Code quality
├── src/                 ← Codice sorgente
└── node_modules/        ← Dipendenze installate
```

---

## 🆘 Se Qualcosa Non Funziona

```powershell
# 1. Verifica Node
node --version  # Deve essere v22+

# 2. Ripulisci
npm cache clean --force
Remove-Item node_modules -Recurse -Force
Remove-Item package-lock.json -Force

# 3. Reinstalla
npm install

# 4. Avvia
npm run dev
```

---

## 📝 Problemi Risolti in Questo Setup

| Problema | Soluzione |
|----------|-----------|
| Node v20.14.0 troppo vecchio | Aggiornato a v22.22.2 con NVM |
| npm corrotto | Reinstallazione pulita |
| Incompatibilità wrangler | Risolto con Node 22 |
| Rollup native module | Risolto con npm install pulito |

---

**Ultimo aggiornamento**: 12 Maggio 2026  
**Creato per**: Applicativo Lovable - React + Vite + TanStack
