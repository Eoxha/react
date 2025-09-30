import React from "react";
import styles from "./styles/Results.module.css"

class ItemCard extends React.Component {

     constructor(props){
        super(props);
        this.state = {
            
        }
    }

    render(){
        return(
            <React.Fragment>
                <div className={styles.card}>
                <div className={styles.innerCard}> 
                    <h3>{this.props.movieName}</h3>
                    <img src={this.props.url} alt={this.props.movieName} height="100"/>
                    <p>{this.props.year}</p>
                </div>
                </div>
            </React.Fragment>
        )
    }
}

export default ItemCard;