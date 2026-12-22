// ---------------------------------------------------------------
// Console easter egg
// ---------------------------------------------------------------
const MONO = "font-family:'IBM Plex Mono',monospace;";

export function consoleEgg() {
    console.log(
        "%c" + String.raw`
█   █   █████       /
██ ██   █   █      /
█ █ █   █   █     /
█   █   █████    /
█   █   █       /
█   █   █      /
`,
        `${MONO}color:#ff7a4d;font-size:11px;line-height:1.2;`
    );
    console.log("%cHi, I'm Martin Pacheco.", `${MONO}font-size:20px;font-weight:500;`);
    console.log(
        "%cOpen to work — if you found this, say hi: martinlpacheco@gmail.com",
        `${MONO}color:#80838a;font-size:12px;`
    );
}
