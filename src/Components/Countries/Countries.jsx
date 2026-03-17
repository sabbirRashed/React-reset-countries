import React, { use, useState } from 'react';
import Country from '../Country/Country';
import "./Countries.css"

const Countries = ({ countriesPromise }) => {
    const [visitedCountries, settVisitedCountries] = useState([]);
    const [visitedFlags, setVisitedFlags] = useState([]);

    const data = use(countriesPromise);
    const countries = data.countries;

    const handleVisitedCountries = (country) => {
        const newVisitedCountries = [...visitedCountries, country];
        settVisitedCountries(newVisitedCountries);
    }
    
    const handleVisitedFlags = (flag)=>{
        const newVisitedFlags = [...visitedFlags, flag];
        setVisitedFlags(newVisitedFlags);
        console.log(visitedFlags, flag)
    }

    return (
        <div>
            <h1>Total countries: {countries.length}</h1>
            <h2>Visited countries: {visitedCountries.length}</h2>
            <h2>Flags visited: {visitedFlags.length}</h2>
            <ol>
                {
                    visitedCountries.map(country=> <li key={country.cca3.cca3}>{country?.name?.common}</li>)
                }
            </ol>
            <div className='visited-flags-container'>
                {
                    visitedFlags.map((flag, index)=> <img key={index} src={flag}></img>)
                }
            </div>
            <div className='countries'>
                {
                    countries.map(country => <Country
                        key={country.cca3.cca3}
                        country={country}
                        handleVisitedCountries={handleVisitedCountries}
                        handleVisitedFlags ={handleVisitedFlags}
                    ></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;