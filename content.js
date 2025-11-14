(async () => {
  console.log("Axis Auto Login aktif.");

  // Buat elemen balon mengambang
  const bubble = document.createElement("div");
  bubble.id = "axis-bubble";
  bubble.title = "Pengaturan Axis Auto Login";
  bubble.textContent = "⚙️";
  document.body.appendChild(bubble);

  // Buat popup pengaturan
  const popup = document.createElement("div");
  popup.id = "axis-popup";
  popup.innerHTML = `
    <h3>⚙️ Pengaturan</h3>
    <label>Username:</label>
    <input type="text" id="axis-username">
    <label>Password:</label>
    <input type="password" id="axis-password">
    <button id="axis-save">Simpan</button>
  `;
  document.body.appendChild(popup);

  // Ambil data tersimpan
  const creds = JSON.parse(localStorage.getItem("axisCreds") || "{}");
  const uInput = popup.querySelector("#axis-username");
  const pInput = popup.querySelector("#axis-password");

  if (creds.username) uInput.value = creds.username;
  if (creds.password) pInput.value = creds.password;

  // Toggle popup saat balon diklik
  bubble.addEventListener("click", () => {
    popup.style.display = popup.style.display === "block" ? "none" : "block";
  });

  // Simpan data ke localStorage
  popup.querySelector("#axis-save").addEventListener("click", () => {
    const username = uInput.value.trim();
    const password = pInput.value.trim();

    if (!username || !password) {
      alert("Username dan password wajib diisi!");
      return;
    }

    localStorage.setItem("axisCreds", JSON.stringify({ username, password }));
    alert("✅ Data tersimpan!");
    popup.style.display = "none";
  });

  // Tunggu elemen form login muncul
  const waitForElement = (selector) =>
    new Promise((resolve) => {
      const interval = setInterval(() => {
        const el = document.querySelector(selector);
        if (el) {
          clearInterval(interval);
          resolve(el);
        }
      }, 200);
    });

  const usernameField = await waitForElement('input[name="username"]');
  const passwordField = await waitForElement('input[name="password"]');
  const disclaimer = document.querySelector('#disclaimer');
  const privacy = document.querySelector('#privacy-policy');

  // Jika kredensial ada, isi otomatis
  if (creds.username && creds.password) {
    usernameField.value = creds.username;
    passwordField.value = creds.password;
    usernameField.dispatchEvent(new Event('input', { bubbles: true }));
    passwordField.dispatchEvent(new Event('input', { bubbles: true }));

    if (disclaimer) disclaimer.checked = true;
    if (privacy) privacy.checked = true;

    console.log("✅ Form diisi otomatis oleh Axis Auto Login.");
  }
})();
