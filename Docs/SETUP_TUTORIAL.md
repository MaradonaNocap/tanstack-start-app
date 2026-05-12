# 🚀 Setup Completo Applicativo Lovable - Tutorial Passo per Passo

**Data**: 12 Maggio 2026  
**Stato**: ✅ FUNZIONANTE  
**Tempo Totale**: ~5 minuti (dopo aggiornamento Node.js)

---

## 📋 Sommario Esecutivo

| Aspetto | Dettagli |
|---------|----------|
| **Problema** | Node.js v20.14.0 era incompatibile con le dipendenze moderne |
| **Soluzione** | Aggiornare a Node.js v22.22.2 e reinstallare i package |
| **Risultato** | ✅ App funzionante su http://localhost:8080/ |
| **Strumento usato** | NVM (Node Version Manager) |

---

## 🔧 Step-by-Step Setup

### Step 1️⃣ - Verifica Versione Node.js Attuale

```powershell
node --version
npm --version
```

**Output ottenuto**: v20.14.0 (❌ troppo vecchio - serve v22+)  
**Motivo**: Le dipendenze come `wrangler`, `vite`, e `@tanstack/react-start` richiedono Node.js >= 22.0.0

---

### Step 2️⃣ - Controllare NVM

```powershell
nvm list
```

**Output**: Mostra le versioni installate e quella attiva

```
  * 20.14.0 (Currently using 64-bit executable)
```

**Nota**: Se non hai NVM, scarica Node.js manualmente da https://nodejs.org/

---

### Step 3️⃣ - Installare Node.js 22 con NVM

```powershell
nvm install 22
```

**Output atteso**:
```
Downloading node.js version 22.22.2 (64-bit)...
Extracting node and npm...
Complete
Installation complete.
If you want to use this version, type: nvm use 22.22.2
```

**Tempo**: ~2-3 minuti  
**Cosa fa**: NVM scarica automaticamente la versione 22 LTS più recente

---

### Step 4️⃣ - Attivare la Nuova Versione

```powershell
nvm use 22.22.2
```

**Output**: `Now using node v22.22.2 (64-bit)`

⚠️ **Importante**: Dopo questo comando, apri un NUOVO terminale per applicare i cambiamenti!

---

### Step 5️⃣ - Riavviare il Terminale

1. Chiudi il terminale corrente
2. Apri un nuovo PowerShell/CMD
3. Verifica: `node --version` → deve mostare `v22.22.2`

**Motivo**: Quando cambi versione con NVM, le variabili d'ambiente devono essere ricaricate

---

### Step 6️⃣ - Pulire le Dipendenze Vecchie

**Opzione A - PowerShell**:
```powershell
cd c:\Users\Rockroky\Desktop\Diego
Remove-Item node_modules -Recurse -Force
Remove-Item package-lock.json -Force
```

**Opzione B - Git Bash / Linux**:
```bash
rm -rf node_modules
rm package-lock.json
```

**Motivo**: npm aveva cache corrotta, una reinstallazione pulita elimina il problema

---

### Step 7️⃣ - Installare le Dipendenze

```powershell
npm install
```

**Output atteso**:
```
added 514 packages
audited 514 packages
found 0 vulnerabilities
```

**Tempo**: ~30-60 secondi  
**Note**:
- Potresti vedere warning come `whatwg-encoding@3.1.1` - sono normali
- Scarica 500+ package e tutte le dipendenze ricorsive

---

### Step 8️⃣ - Avviare l'Applicazione

```powershell
npm run dev
```

**Output atteso**:
```
VITE v7.3.3  ready in 18335 ms

➜  Local:   http://localhost:8080/
➜  Network: http://192.168.1.151:8080/
➜  Network: http://192.168.56.1:8080/
➜  Network: http://172.26.16.24:8080/
➜  press h + enter to show help
```

**Tempo**: ~15-20 secondi per avvio iniziale  
**Prossimo**: Apri il browser su http://localhost:8080/

---

## ⚠️ Errori Comuni e Soluzioni

### Errore 1: "node: The specified version was not found"
```
Causa: La versione di Node non è installata
Soluzione: nvm list → nvm install 22
```

### Errore 2: "npm error Invalid Version:"
```
Causa: npm è corrotto e node_modules è malformato
Soluzione: 
  npm cache clean --force
  Remove-Item node_modules -Recurse -Force
  npm install
```

### Errore 3: "engine 'node' is incompatible: Expected >=22.0.0"
```
Causa: Node.js è troppo vecchio
Soluzione: Segui gli Step 3-4 per aggiornare a Node 22
```

### Errore 4: "VITE connection refused"
```
Causa: Vite non è avviato correttamente
Soluzione: Controlla che "npm run dev" sia in esecuzione senza errori
```

---

## 🎯 Comandi Utili Giornalieri

```powershell
# Verificare versioni
node --version && npm --version

# Vedere versioni NVM disponibili
nvm list

# Cambiare versione Node
nvm use 22.22.2

# Reinstallare dipendenze
npm install

# Avviare dev server
npm run dev

# Build per produzione
npm run build

# Formattare il codice
npm run format

# Linting
npm run lint

# Vedere aiuto Vite
npm run dev  # poi premi "h + Enter"
```

---

## 📦 Dettagli Progetto

```json
{
  "nome": "tanstack_start_ts",
  "tipo": "React Application",
  "framework_build": "Vite",
  "linguaggio": "TypeScript",
  "ui_library": "shadcn/ui (Radix UI + Tailwind)",
  "router": "TanStack Router v1.168+",
  "state_management": "React Query v5.83+",
  "styling": "Tailwind CSS v4.2",
  "form_validation": "React Hook Form + Zod",
  "framework_server": "TanStack Start v1.167+",
  "backend_optional": "Cloudflare Workers",
  "porta_dev": 8080,
  "node_minimo": "v22.0.0"
}
```

---

## ✅ Checklist Finale

- [x] Node.js aggiornato a v22.22.2
- [x] npm install completato senza errori
- [x] npm run dev avviato correttamente
- [x] http://localhost:8080/ accessibile nel browser
- [x] Console browser senza errori critici
- [x] Hot reload funzionante (modifiche si riflettono live)

---

## 💡 Tips Bonus

**Tip 1**: Usa sempre Node 22
```powershell
# Aggiungi al profilo PowerShell
nvm use 22.22.2
```

**Tip 2**: Formatta il codice prima di committare
```powershell
npm run format
```

**Tip 3**: Quando aggiungi nuovi package
```powershell
npm install <package-name>
```

**Tip 4**: Controlla il linting regolarmente
```powershell
npm run lint
```

**Tip 5**: Se tutto si blocca, prova
```powershell
npm cache clean --force
```

---

## 🚀 Comando Finale - One-Liner Setup

Se devi rifare tutto da zero:

```powershell
nvm install 22; nvm use 22.22.2; npm install; npm run dev
```

---

## 📞 Domande Frequenti

**D**: Posso usare ancora Node 20?  
**R**: No, le dipendenze richiedono esplicitamente Node 22+

**D**: Cosa succede se cambio versione di Node?  
**R**: Devi riaprire il terminale e fare `npm install` di nuovo

**D**: Quanto spazio occupa?  
**R**: ~500MB per node_modules + dipendenze

**D**: Posso hostare l'app da qui?  
**R**: `npm run build` crea una versione di produzione in `dist/`

**D**: Come faccio a debug?  
**R**: Apri DevTools nel browser con F12

---

**Status Finale**: ✅ **TUTTO FUNZIONANTE**

Buona programmazione! 🎉
