# KeyStudio

Estúdio de teclado MIDI no navegador: camadas e split de timbres, pads de louvor, pad contínuo, gravação multipista e importação de .sf2 / .sfz / WAV / MP3.

Site: <https://duocreativeagencia-crypto.github.io/keystudio/>

## Instalar

### Android (celular ou tablet)
1. Abra o site no **Google Chrome**.
2. Toque em **📲 Instalar app** (ou menu ⋮ do Chrome → *Instalar app* / *Adicionar à tela inicial*).
3. Abra pelo ícone **KeyStudio** na tela inicial — abre em tela cheia, como um aplicativo.

### PC (Windows)
- **Pelo site:** abra no Chrome ou Edge e clique em **📲 Instalar app** (ou no ícone de instalar na barra de endereço).
- **Sem internet (pasta local):** dê dois cliques em `KeyStudio.bat`. Ele abre o estúdio numa janela própria do Chrome/Edge usando os sons da pasta `sons/` do computador.

## Ligar o teclado e a interface de áudio (hub USB‑C)

```
Teclado MIDI ──USB──┐
                    ├── Hub / adaptador USB‑C (OTG) ── celular / tablet / PC
Interface de áudio ─┘                                       │
        │  (saída L/R)                                      │
        └──── mesa de som / caixas  ◄── o som dos timbres volta pela interface
```

1. Ligue o **teclado** e a **interface de áudio** no hub USB‑C e o hub no aparelho (no celular o hub precisa ser **OTG**; se possível use um hub com entrada de energia/PD para não descarregar o celular).
2. Abra o KeyStudio e toque em **▶ Iniciar** — deixe marcado *Testar conexões* para ver se o teclado e a interface foram reconhecidos.
3. Em **🔌 Conexões** escolha a **interface de áudio como saída** (no Android a saída USB costuma ser usada automaticamente quando conectada).
4. Ligue a saída L/R da interface na mesa de som.
5. Se o navegador perguntar, toque em **Permitir** para o acesso MIDI.

Dicas de palco: com o áudio iniciado, o app **mantém a tela acesa**. Use os botões ◀ ▶ acima do teclado da tela para trocar de oitava; no celular deitado o teclado fica maior.

## Usar sem internet (offline)

- O app em si fica guardado no aparelho depois da primeira abertura e abre mesmo sem internet.
- Os sons que você usar ficam guardados sozinhos.
- Para deixar tudo pronto antes do culto/show: menu **☰ → ⬇ Baixar sons para usar offline**, marque os pacotes e toque em *Baixar selecionados*. A tela mostra o tamanho real de cada pacote, o espaço livre, permite **tentar de novo** o que falhou e **apagar sons baixados** para liberar espaço.
- Quando sair uma versão nova aparece o aviso **“Nova versão disponível — Atualizar”**. Nada muda sozinho no meio do uso: só atualiza quando você tocar em *Atualizar*. Os sons baixados continuam guardados.

## Para quem mantém o site

- `sw.js` guarda o app por versão (`VERSION`). Mudanças em `index.html`, `manifest.json` ou `sons/pacotes/index.js` são detectadas sozinhas e oferecidas no aviso de atualização; ao mudar o próprio `sw.js`, troque o `VERSION`.
- Os bancos GM grandes (`sons/MusyngKite`, `sons/FluidR3_GM`, `sons/FatBoy`) não vão para o Git: no site eles vêm da CDN (gleitz.github.io) e ficam guardados no aparelho.

Créditos dos sons: veja `sons/CREDITOS.txt`.
