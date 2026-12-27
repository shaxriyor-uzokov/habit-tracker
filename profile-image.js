const profileImage = document.querySelector(".profile-image");
const profileInput = document.querySelector("#profile-input");

profileImage.addEventListener("click", () => {
  profileInput.click();
});

profileInput.addEventListener("change", () => {
  const file = profileInput.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = () => {
      profileImage.src = reader.result;

      localStorage.setItem("profileImage", reader.result);
    };

    reader.readAsDataURL(file);
  }
});

const savedImage = localStorage.getItem("profileImage");

if (savedImage) {
  profileImage.src = savedImage;
}
