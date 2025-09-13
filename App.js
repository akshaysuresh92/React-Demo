import React from "react";
import ReactDOM from "react-dom/client"

const h1 = React.createElement('h1', {id: 'heading'}, "hello from react");
const child = React.createElement('div', {id: 'child'}, [h1, h1])
const parent =  React.createElement('div', {id: 'parent'}, [child, child])


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(parent);