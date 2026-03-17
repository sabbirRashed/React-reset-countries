import React, { useState } from 'react';
import "./Country.css";


const Country = ({ country, handleVisitedCountries, handleVisitedFlags }) => {

    const [visited, settVisited] = useState(false);
    // console.log(handleVisitedCountries)
    const handleBtn = () => {

        // Basic system:
        // if(visited === true){
        //     settVisited(false);
        // }
        // else{
        //     settVisited(true);
        // }

        // 2nd system:
        // visited?settVisited(false): settVisited(true);

        // 3rd system:
        settVisited(!visited);
        handleVisitedCountries(country);
    }

    return (
        // <div className={`country ${visited? 'visited-country': 'not-visited-country'}`}>
        <div className={`country ${visited && 'visited-country'}`}>
            <img src={country?.flags?.flags?.png} alt={country?.flags?.flags?.alt} />
            <h2>Country: {country?.name?.common}</h2>
            <p>Capital: {country?.capital?.capital[0] ? country?.capital?.capital[0] : "No official capital"}</p>
            <p>Area: {country?.area?.area} sqr km {country?.area?.area > 300000 ? "(large)" : "(small)"}</p>
            <p>Region: {country?.region?.region}</p>
            <div>
                <button onClick={handleBtn}>{visited ? "Visited" : "Not Visited"}</button>
                <button onClick={()=> {handleVisitedFlags(country?.flags?.flags?.png)}}>Add flag</button>
            </div>

        </div>
    );
};

export default Country;