import React from "react";
import SearchForm from "./SearchForm";


class SearchBar extends React.Component{

  

    constructor(props){
        super(props);
        this.state = {
            searchTerm:""
        };
      
        this.inputRef=React.createRef();
    }

    updateHook= (event) => {
        this.setState({searchTerm: event.target.value});
         
    }

    searchHandler=(e)=> {
        this.setState({searchTerm: this.inputRef.current.value});
       
        if(this.state.searchTerm.length<=3){
            alert("no voy");
        }
        alert(this.inputRef.current.value);
    };

    render(){
        return(
            <React.Fragment>
                <div>
                    { this.props.resultsNo > 0 ?
                        (<h2>{this.props.resultsNo} results found for {this.state.searchTerm}.</h2>)
                        : <span/>
                    }
                    
                    <SearchForm queryHandler = {this.searchHandler} 
                    updateHook = {this.updateHook} 
                    searchTerm = {this.state.searchTerm} 
                    ref = {this.inputRef}/>
                </div>
                
            </React.Fragment>
        );

    }

}

export default SearchBar;