import React from 'react';import {createRoot} from 'react-dom/client';import App from './App.jsx';import './index.css';
class Boundary extends React.Component{state={failed:false};static getDerivedStateFromError(){return{failed:true}}
render(){return this.state.failed?<p role="alert" className="p-8">The dashboard crashed. Reload the page, then check the server state in the AWS console.</p>:this.props.children}}
createRoot(document.getElementById('root')).render(<Boundary><App/></Boundary>);
