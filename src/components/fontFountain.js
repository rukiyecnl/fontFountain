import HistoryArea from "./historyArea";
import bind from "./bind";

export default class FontFountain {
    constructor({fontList, alphabet}) {
        const myBind = new bind();
        this.myBind = myBind; 
        this.myHistory = new HistoryArea(this);

        this.app = myBind.bindCatchElement("App");
        this.previewContainer = myBind.bindCreateElementForApp("div", "previewContainer");
        this.fontListContainer = myBind.bindCreateElementForApp("div", "fontListContainer");
        this.preview = myBind.bindCreateElement("div","preview");
        this.inputArea = myBind.bindCreateElement("input","inputArea");

        this.history = [];
        this.previewText = this.preview.textContent;
        this.fontList = fontList;
        this.alphabet = alphabet;
        this.closestCh = "";

        
    }
    
    init(){
        this.setLocalStorage();
        this.showFontList(this.fontList);
        this.showPreview();
        this.setInputAreaFeature();
        this.changePreview();
        this.wheelState();
    }

    setLocalStorage(){
        const historyList = localStorage.getItem("historyList");
        if (historyList) {
            this.history = JSON.parse(historyList);
            this.history.forEach(font => {
                this.myHistory.showHistory(font); 
            }
            );
        }else{
            localStorage.setItem("historyList", JSON.stringify(this.history));
        }
    }

    setInputAreaFeature(){
        this.previewContainer.appendChild(this.inputArea);
        this.inputArea.elementType = "text";
        this.inputArea.placeholder = "preview için yazı ekleyiniz.."
        this.inputArea.name = "previewInput";
    }

    showFontList(fontList) {
        this.fontListContainer.innerHTML = "";

        fontList.forEach(font => {
            const item = this.myBind.bindCreateElement("div", "font-item");
            item.textContent = font;    
            item.style.fontFamily = font;
            this.fontListContainer.appendChild(item);
        });
    }

    changePreview(){
        const allFonts = document.querySelectorAll(".font-item");

        allFonts.forEach((item) => {
            item.addEventListener("click", (e) => {
                e.preventDefault();
                this.preview.style.fontFamily = e.target.style.fontFamily;
                console.log(e.target.innerHTML);
                

                const previewFontFamily = this.preview.style.fontFamily;

                this.myHistory.addHistory(previewFontFamily);

                this.renderPreview();
                this.selectedFontItem(allFonts, item);
            })
        })

        this.inputArea.addEventListener("input", e => {
            if (e.target.value == "") {
                this.previewText = "preview";
            }else{
                this.previewText = e.target.value;
            }
            this.renderPreview();
        });

    }


    selectedFontItem(allFonts, item){
        allFonts.forEach( (f) => {f.classList.remove("active")});
        item.classList.add("active");

    }

    renderPreview(){
        
        this.preview.innerHTML = "";
        for (let i = 0; i < this.previewText.length; i++) {
            const ch = this.previewText[i];  
            const span = this.myBind.bindCreateElement("span", "previewChar");
            span.dataset.index = i;
            span.textContent = ch;
            this.preview.appendChild(span);
        }
    }

    showPreview(){
        this.previewContainer.appendChild(this.preview);
        this.previewText = "preview";
        this.renderPreview();
    }

    wheelState() {
        this.preview.addEventListener("wheel", (e) => {
            e.preventDefault();
            const span = e.target.closest(".previewChar");

            if (!span) return;

            const currentChar = span.textContent;
            const alphabet = this.alphabet;
            const index = alphabet.indexOf(currentChar);

            if (index === -1) return; 

            const direction = e.deltaY < 0 ? +1 : -1;
            const newIndex = (index + direction + alphabet.length) % alphabet.length;
            const newChar = alphabet[newIndex];

            span.textContent = newChar;

            const i = Number(span.dataset.index);
            
            this.previewText =
                this.previewText.slice(0, i) +
                newChar +
                this.previewText.slice(i + 1);
        });
    }


}

