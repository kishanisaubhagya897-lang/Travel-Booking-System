import { useEffect, useState } from "react";
import Card from "../components/Card";
import API from "../services/api";


export default function Agents() {

  const [agents, setAgents] = useState([]);

  useEffect(() => {
    API.get("/agents")
      .then((res) => {
        setAgents(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div className="p-10 bg-soft min-h-screen">

      <h1 className="text-3xl font-bold mb-8 text-center">
        Tourist Agents & Packages
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {agents.map((agent) => (
          <Card 
            key={agent.id}
            id={agent.id}
            type="agents"
            image={agent.image}
            title={agent.title}
            location={agent.location}
            price={`$${agent.price} / package`}
            rating={agent.rating}
            buttonText="Book Package"
          />
        ))}
      </div>

    </div>
  );
}