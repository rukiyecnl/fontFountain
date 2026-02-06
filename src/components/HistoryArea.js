import bind from "./bind";

export default class HistoryArea{
    constructor(parent){
        this.parent = parent;
        const myBind = new bind();
        this.myBind = myBind;
        this.historyMainContainer = myBind.bindCreateElementForApp("div", "historymainContainer");
        this.historyWithHeader = myBind.bindCreateElement("div", "historyWithHeader");
        this.historyContainer = myBind.bindCreateElement("ul", "historyContainer");
        this.applicationID = myBind.bindCreateElement("div", "applicationID");
        this.historyHead = myBind.bindCreateElement("div", "historyHead");

        this.showContainers();
        this.setApplicationIDFeatures();
    }
    showContainers(){
        this.historyMainContainer.appendChild(this.applicationID);
        this.historyMainContainer.appendChild(this.historyWithHeader);
        this.historyWithHeader.appendChild(this.historyHead);
        this.historyWithHeader.appendChild(this.historyContainer);

        this.historyHead.innerHTML = `History`;
    }

    setApplicationIDFeatures(){
        this.applicationID.innerHTML = `
            <div> 
                <div>
                    <h2 class="logo">Font Fountain</h2> 
                </div>
                <div class="IDContent">
                    <div>Tasarım, hem estetik hem de sade bir arayüzle kullanıcının 
                        dikkatini tamamen tipografiye yönlendirecek şekilde şekillendirildi. 
                        Geniş font çeşitliliği ise kullanıcıya 
                        hem logo/marka tasarımlarını hem de standart metin içeriklerini
                        değerlendirebileceği çok yönlü bir deneyim sunmayı amaçlıyor.</div>
                </div>
            </div>
        `
    }

    addHistory(previewFontFamily){
        const cleanFontName = previewFontFamily.replace(/"/g, "");

        if (this.parent.history.includes(cleanFontName)) {
            return;
        }else{
            this.parent.history.push(cleanFontName);
            localStorage.setItem("historyList", JSON.stringify(this.parent.history));
            this.showHistory(cleanFontName);

        }
    }

    showHistory(chosedFontFamily){
        const item = this.myBind.bindCreateElement("li");
        item.className = "history-item";
        item.textContent = chosedFontFamily;    
        item.style.fontFamily = chosedFontFamily;
        this.historyContainer.appendChild(item);
        
        this.historyContainer.prepend(item);
        this.changePreviewWithHistory();
    }

    changePreviewWithHistory(){
        const historyItems = document.querySelectorAll(".history-item");
        
        historyItems.forEach((item) => {
            item.addEventListener("click", (e) => {
                console.log("tıklandı");
                
                e.preventDefault();
                this.parent.preview.style.fontFamily = e.target.style.fontFamily;
                this.parent.selectedFont = e.target.innerHTML;

                this.parent.renderPreview();
            })
        })    
    }


}