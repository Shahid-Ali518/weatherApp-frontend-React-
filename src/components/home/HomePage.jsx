import React, { useState } from 'react'
import styles from "./HomePage.module.css";
import WeatherResponse from '../common/WeatherResponse';

const HomePage = () => {

    const [query, setQuery] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [error, setError] = useState("");

    const handleSearch = () =>{
        setSearchQuery(query);
    };


    return (

        <>


            <div className={styles.homeContainer}>
                <div className={styles.homeHeading}>
                    <h3>Welcome to SmartWeather</h3>
                    <h5>Here you can find real-time weather forcasting.</h5>
                </div>

                <div className={styles.homeWeatherSearch}>

                    <div className={styles.searchInput}>
                        <input type="text"
                            placeholder='Search Weather...'
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </div>

                    <div className={styles.searchButton}>
                        <button onClick={ handleSearch} >Search</button>
                    </div>
                </div>
            </div>

            <WeatherResponse query={searchQuery} />
        </>

    );

}

export default HomePage;
