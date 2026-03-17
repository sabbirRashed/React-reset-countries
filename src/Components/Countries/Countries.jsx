import React, { use } from 'react';
import Country from '../Country/Country';

const Countries = ({countriesPromise}) => {

    const data = use(countriesPromise);
    const countries = data.countries;

    return (
        <div>
            <p>Go Out side and explore the world</p>
            <h2>Total {countries.length} countries</h2>
            {
                countries.map(country=> <Country country={country}></Country>)
            }
        </div>
    );
};

export default Countries;