import "./style.css";
import { formImage } from "./formImage.js";

document.querySelector("#app").innerHTML = `
  <h1>Consume API Books</h1>
  <form id="bookForm">
      <label for="title">Title</label>
      <input type="text" id="title" name="title">
      <label for="image">Image</label>
      <input type="file" id="image" name="image" accept="image/*">
      <button type="submit">Add Image Book </button>
  </form>
  <div id="response">
      <img id="bookImage" src="" alt="">
  </div>
`;

formImage("bookForm");
