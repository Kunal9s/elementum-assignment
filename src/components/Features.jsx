

const Card = ({title, description}) => {
    return (
        <div className="card">
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    )
};

const Features = () => {
    const data = [
        {title: "Fast", description: "Super fast app"},
        {title: "responsive", description: "Works on all devices"},
        {title: "Clean UI", description: "Modern design"},  
    ];

    return (
        <section>
            {data.map((item, index) => (
                <Card key={index} {...item} />
            ))}
        </section>
    )
};

export default Features;