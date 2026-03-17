import React from 'react';

const Country = ({country}) => {
    console.log(country.flags.flags.png)
    return (
        <div>
            <img src="" alt="" />
            <h2>Country: {country?.name?.common}</h2>
        </div>
    );
};

export default Country;