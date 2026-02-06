export default class bind{
    constructor(){
        this.app = this.bindCatchElement("App");
    }

    bindCatchElement(elementName){
        const element = document.getElementById(elementName);
        return element;
    }
    
    bindCreateElement(elementType, elementClass){
        const element = document.createElement(elementType);
        element.className = elementClass;
        return element;
    }
    
    bindCreateElementForApp(elementType, elementId){
        const element = document.createElement(elementType);
        element.id = elementId;
        this.app.appendChild(element);
        //element.innerHTML = "<p>“The purpose of abstracting is not to be vague, but to create a new semantic level in which one can be absolutely precise.” ― Edsger W. Dijkstra</p>"
        return element;
    }
}
