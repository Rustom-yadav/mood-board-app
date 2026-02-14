
export function MoodBoardItem({ color = "white", image, description }) {
  
    return (
      <div className="mood-board-item" style={{ backgroundColor: color }}>
        <img
          className="mood-board-image"
          src={image}
          alt={description}
        />
        <h3 className="mood-board-text">{description}</h3>
      </div>
    );
  }
  
  export function MoodBoard() {
    const imageData = [
      { id: 1, src: "https://cdn.freecodecamp.org/curriculum/labs/pathway.jpg", description: "Pathway" },
      { id: 2, src: "https://cdn.freecodecamp.org/curriculum/labs/shore.jpg", description: "Shore" },
      { id: 3, src: "https://cdn.freecodecamp.org/curriculum/labs/grass.jpg", description: "Grass" },
      { id: 4, src: "https://cdn.freecodecamp.org/curriculum/labs/ship.jpg", description: "Ship" },
      { id: 5, src: "https://cdn.freecodecamp.org/curriculum/labs/santorini.jpg", description: "Santorini" },
      { id: 6, src: "https://cdn.freecodecamp.org/curriculum/labs/pigeon.jpg", description: "Pigeon" }
    ];
  
    return (
      <div>
        <h1 className="mood-board-heading">Destination Mood Board</h1>
        <div className="mood-board">
          {imageData.map((item) => (
            <MoodBoardItem
              key={item.id}
              image={item.src}
              description={item.description}
            />
          ))}
        </div>
      </div>
    );
  }
  
  