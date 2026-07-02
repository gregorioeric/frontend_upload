export async function formImage(element) {
  const form = document.getElementById(element);
  const img = document.getElementById("bookImage");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    formData.append("image", form.image.files[0]);
    // const reader = new FileReader();
    // reader.readAsDataURL(form.image.files[0]);
    // reader.onload = (e) => {
    //   img.src = e.target.result;
    // };

    const img = {
      title: form.title.value,
    };
    console.log(img);

    const response = await fetch("http://localhost:7809/upload", {
      method: "POST",
      body: formData,
    });
    const data = await response.json();
    console.log(data.error);
    return data;
  });
}
