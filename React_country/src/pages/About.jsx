import countryFacts from "../api/countryData.json";

export const About = ()=>{
    return (
    <section className="section-about container">
        <h2 className="container-title">
        Here are the Interesting Facts
        <br />
        we're proud of
        </h2>
        <div className="gradient-cards">
        {
            countryFacts.map((val,i)=>{

          return(
            <div className="card" key={i}>
                <div className="container-card bg-blue-box">
                    <p className="card-title">{val.countryName}</p>
                    <p>
                        <span className="card-description">Capital: </span>
                        {val.capital}
                    </p>
                    <p>
                        <span className="card-description">Population: </span>
                        {val.population}
                    </p>
                    <p>
                        <span className="card-description">Interesting Facts: </span>
                        {val.interestingFact}
                    </p>
                </div>
            </div>
        );
        })
    }
        </div>
    </section>
    );
};