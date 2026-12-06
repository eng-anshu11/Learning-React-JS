// const { createElement } = require("react")

// const { Children } = require("react")

function customRender(reactElement, Container){

   /* const domElement = document.createElement(reactElement.type)   // element create hua 
    
    domElement.innerHTML = reactElement.Children          // domElement.InnerHTML = me reactElement ke children ko add kr do
    domElement.setAttribute('href', reactElement.props.href)    // dom element me setAttribute 'href' ye link ka hai reactElement ka properties uska href set ho gya 
    domElement.setAttribute('target', reactElement.props.target)    // same as here 

    Container.appendChild(domElement) */         // Container usme appendChild(domElement inject kr do)
  

// loop based code optimize
    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.Children
    for (const prop in reactElement.props) {
        if (prop === "Children")continue;
        domElement.setAttribute(prop, reactElement.props[prop])

    }
    Container.appendChild(domElement)

}
const reactElement = {
    type: 'a',                  // type like div ya phir paragraph(p) but yha pe anchor tag(a)
    props: {                        // properties 
        href: 'https://youtube.com',
        target: '_blank'
    },
    Children: 'pls click on the link content'
}

const rootContainer = document.querySelector('#root')
customRender(reactElement, rootContainer)     // customRender liye aur usme reactElement ko add root me 





// function customRender (reactElement, Container) {
//     const domElement = document.createElement(reactElement.type)   // element create
//     domElement.innerHTML = reactElement.children
//     domElement.setAttribute('href', reactElement.props.href)
//     domElement.setAttribute('target', reactElement.props.target)

//     Container.appendChild(domElement)
// }

// const reactElement = {
//     type: 'a',
//     props : {
//         href: 'https://google.com',
//         target: '_blank'
//     },
//     children: 'click me to visit google'
// }

// const mainRoot = document.querySelector('#root')

// customRender (reactElement, mainRoot)