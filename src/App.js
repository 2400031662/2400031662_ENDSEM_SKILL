import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

function App() {
  const [courses, setCourses] = useState([
    "Full Stack Development",
    "Data Science",
    "Cyber Security",
    "Cloud Computing",
    "AI and Machine Learning"
  ]);

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(courses);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setCourses(items);
  };

  return (
    <div style={{ width: "400px", margin: "50px auto", fontFamily: "Arial" }}>
      <h2 style={{ textAlign: "center" }}>Course List (Drag to Rearrange)</h2>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="courseList">
          {(provided) => (
            <ul
              {...provided.droppableProps}
              ref={provided.innerRef}
              style={{ listStyle: "none", padding: 0 }}
            >
              {courses.map((course, index) => (
                <Draggable key={course} draggableId={course} index={index}>
                  {(provided) => (
                    <li
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      style={{
                        padding: "12px 16px",
                        margin: "8px 0",
                        background: "#cce5ff",
                        borderRadius: "6px",
                        fontSize: "16px",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                        ...provided.draggableProps.style,
                      }}
                    >
                      {course}
                    </li>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </ul>
          )}
        </Droppable>
      </DragDropContext>

      <div style={{ marginTop: "20px" }}>
        <h3>Current Order:</h3>
        <ol>
          {courses.map((course) => (
            <li key={course}>{course}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default App;
