import React from "react";

class Components extends React.Component{
    
    names = [{id:1,name:"Naresh"},{id:2,name:"Hussain"}];

    render(){

        return(

            <ul>
                {
                    this.names.map((obj,index)=> <li key = {index}>Name : {obj.name}</li>)
                }

            </ul>
        )
    }

};
export default Components;