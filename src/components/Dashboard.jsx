import React from "react";
import { useFunctionsHook } from "../hooks/useFunctionsHook";
import Contador from "./Contador/Contador";
import Card from "./Card/Card";

const Dashboard = () => {
  //states
  //useefect
  //hooks
  //context
    const { data, counter, restarClick, sumarClick } = useFunctionsHook();
  console.log(data, 'dashboard');
  return (
    <>
    {
      data?.map((personaje)=> <Card key={personaje.id} data={personaje} /> )
    }
    {/* comentado porq no se usa el contador */}
    {/* <Contador counter={counter} restarClick={restarClick} sumarClick={sumarClick} /> */}
    </>
  );
};

export default Dashboard;
