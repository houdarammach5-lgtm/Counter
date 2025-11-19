import React, { Component } from "react";

class Valeur extends Component {
  render() {
    return (
      <div
        style={{
          border: "1px solid black",
          width: "190px",
          textAlign: "center",
          padding: "10px",
          marginBottom: "10px",
        }}
      >
        {this.props.counter}
      </div>
    );
  }
}

export default Valeur;
