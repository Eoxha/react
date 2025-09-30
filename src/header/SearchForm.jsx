import React from "react";
import styles from "./styles/Search.module.css"


const SearchForm=React.forwardRef((props, ref) => {
    const {queryHandler, updateHook, searchTerm}=props;
    return(
        
        <React.Fragment>
            <form onSubmit={()=> queryHandler()}>
                <div>
                    <input className={`${styles.roundEdge} ${styles.movieName}`} type="text" name="searchTerm" id="searchTerm" ref={ref} onChange={updateHook} value={searchTerm} />
                    &nbsp;
                    <button className={styles.roundEdge} type="submit">Search</button>
                </div>
            </form>

        </React.Fragment>
    );
    
});

export default SearchForm;