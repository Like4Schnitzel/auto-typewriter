// run this in the browser console

const startBox = document.querySelector(".ui-dialog[aria-describedby='startDialog']");
let charsPerTenMins;
do {
    charsPerTenMins = parseInt(prompt("How many characters per 10 minutes would you like to achieve?"));
} while (charsPerTenMins === NaN);
const msToWait = 600000 / charsPerTenMins;

const encrypted = JSON.parse(document.getElementById("lc").innerText);
const encryptionPassword = "8fc374542b25f1f38327f8cad2985d05";
const encryptionKey = CryptoJS.PBKDF2(encryptionPassword, CryptoJS.enc.Hex.parse(encrypted.salt), {
    hasher: CryptoJS.algo.SHA512,
    keySize: 8,
    iterations: 999
});
const decrypted = CryptoJS.AES.decrypt(encrypted.ct, encryptionKey, {
    iv: CryptoJS.enc.Hex.parse(encrypted.iv)
}).toString(CryptoJS.enc.Utf8);

const firstCharacter = document.getElementById("al").innerText;
const allCharacters = firstCharacter + decrypted;

let currentCharIndex = 0;
const inputObserver = new MutationObserver(() => {
    currentCharIndex++;
});
inputObserver.observe(document.getElementById("doneText"), {characterData: true, childList: true});

//this gets called upon the vanishing of the initial ui box
const init = (mutations, observer) => {
    observer?.disconnect(); // we don't want to call this twice
    setInterval(() => {
        const keyToPress = allCharacters[currentCharIndex];
        document.activeElement.value = keyToPress;
        document.activeElement.dispatchEvent(new InputEvent("input"));
    }, msToWait);
}


if (startBox.style.display != "none") { // check if box is currently shown
    const initObserver = new MutationObserver(init);
    const config = { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] };
    initObserver.observe(startBox, config);
} else { // if it isnt, just run it
    init();
}
