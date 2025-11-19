import React, { Component } from "react";
import Valeur from "./Valeur";
import PasIncrement from "./PasIncrement";
import PasDecrement from "./PasDecrement";

class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      counter: 0,
      pasIncrement: 2,
      pasDecrement: 2,
    };
  }

  incrementer = () => {
    this.setState({ counter: this.state.counter + this.state.pasIncrement });
  };

  decrementer = () => {
    this.setState({ counter: this.state.counter - this.state.pasDecrement });
  };

  initialiser = () => {
    this.setState({ counter: 0 });
  };

  changerPasIncrement = (p) => {
    this.setState({ pasIncrement: p });
  };

  changerPasDecrement = (p) => {
    this.setState({ pasDecrement: p });
  };

  render() {
    return (
      <div style={{ textAlign: "center"}}>
        <Valeur counter={this.state.counter} />

        <div style={{ 
          display: "flex", 
          justifyContent: "center", 
          gap: "10px", 
          margin: "20px 0" 
        }}>
          <button
            onClick={this.incrementer}
            style={{ 
              backgroundColor: "blue", 
              color: "white", 
              padding: "10px 20px",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Incrementer
          </button>
          <button
            onClick={this.decrementer}
            style={{ 
              backgroundColor: "blue", 
              color: "white", 
              padding: "10px 20px",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Decrementer
          </button>
          <button
            onClick={this.initialiser}
            style={{ 
              backgroundColor: "blue", 
              color: "white", 
              padding: "10px 20px",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Initialiser
          </button>
        </div>


        <div style={{ display: "block" }}>
          <PasIncrement 
            pasActuel={this.state.pasIncrement} 
            changerPas={this.changerPasIncrement} 
          />
          <PasDecrement 
            pasActuel={this.state.pasDecrement} 
            changerPas={this.changerPasDecrement} 
          />
        </div>
      </div>
    );
  }
}

export default Counter;