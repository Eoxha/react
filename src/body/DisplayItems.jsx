import React from "react";
import styles from "../body/styles/Results.module.css"
import ItemCard from "./ItemCard";

class DisplayItems extends React.Component{

    constructor(props){
        super(props);
        this.state = {
            results:[...this.props.items]
            
            
        }
    }
    
    render(){
        return(
            <React.Fragment>
                <div id="results" className={styles.results}>
                {this.state.results.map((object, i) => <ItemCard key={object.key} movieName={object.name} url={object.url} year={object.year} />)}
                </div>
            </React.Fragment>
        )
    }

}

export default DisplayItems;