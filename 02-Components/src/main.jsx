
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'


function MyApp() {
  return (
    <div>
      <h2>custom App !!!</h2>
    </div>
  )
}


const anotherElement = (
  <a href='https://google.com' target='_blank'>Visit on google</a>
)

const anotherUser = "chai or code sss"

const reactElement = React.createElement(
  'a',
  {href: 'https://youtube.com', target: '_blank'},
  'click on the youtube',
  anotherUser
)

ReactDOM.createRoot(document.getElementById('root')).render(


  <>
  <App/>
  <MyApp/>
  {anotherElement}
{reactElement}
  </>
)