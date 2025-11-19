import React, { Component } from "react";
class PasIncrement extends Component {
  render() {
    const { changerPas } = this.props;

    return (
      <fieldset style={{ marginRight: "10px" }}>
        <legend>Pas d'incrémentation</legend>
        {[1, 2, 3, 4, 5].map((p) => (
          <button
            key={p}
            onClick={() => changerPas(p)}
            style={{ backgroundColor: "blue", color: "white", margin: "2px" }}
          >
            {p}
          </button>
        ))}
      </fieldset>
    );
  }
}

export default PasIncrement;
