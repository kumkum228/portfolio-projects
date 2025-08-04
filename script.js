// for projects
const projects = [
    {
      name: "Puppy Photo",
      description: "An adorable puppy captured in a cute photo. A simple and adorable web page dedicated to showcasing a high-quality photo of a puppy.",
      tools: "HTML, CSS",
      link: "att/Puppy_photo/index.html"
    },
    {
      name: "Daily Fortune",
      description: "Displays a new fortune or motivational quote each day. This project delivers a daily fortune-telling experience through a clean and interactive interface. Users receive a randomized fortune message each time they visit or refresh the page—offering a touch of fun and positivity in everyday browsing.",
      tools: "HTML, CSS, JavaScript",
      link: "att/Daily__fortune/index.html"
    },
    {
      name: "Creamy Chocolate Cupcakes",
      description: "A bakery-themed website showcasing cupcakes. This is a delightful recipe webpage that showcases a rich and creamy chocolate cupcake recipe. The page includes a visually appealing layout featuring a list of ingredients, step-by-step baking instructions, and a delicious photo to tempt dessert lovers.",
      tools: "HTML, CSS, JavaScript",
      link: "att/Creamy_Chocolate_Cupcakes/index.html"
    },
    {
      name: "Davie's Burgers Order",
      description: "A burger ordering interface for a fictional burger joint. This project simulates an online food ordering interface for Davie's Burgers. Users can select menu items, view their order summary, and proceed as if placing an actual food order. The layout is user-friendly and focused on showcasing items in a visually appealing way.",
      tools: "HTML, CSS, JavaScript",
      link: "att/Davie's_Burgers_Order/index.html"
    }
  ];

  // To track which detail is shown
  const shownDetails = {};

  function toggleDetails(event, index) {
    event.preventDefault();
    const li = event.target.closest("li");

    // Check if detail div already exists
    if (shownDetails[index]) {
      shownDetails[index].remove();
      delete shownDetails[index];
    } else {
      // Remove other open detail blocks
      Object.keys(shownDetails).forEach(key => {
        shownDetails[key].remove();
        delete shownDetails[key];
      });

      const project = projects[index];
      const detailDiv = document.createElement("div");
      detailDiv.className = "inline-details";
      detailDiv.style.marginTop = "10px";
      detailDiv.style.padding = "10px";
      detailDiv.style.backgroundColor = "#f2f2f2";
      detailDiv.style.border = "1px solid #ccc";
      detailDiv.innerHTML = `
        <strong>${project.name}</strong><br>
        <strong>Description:</strong> ${project.description}<br>
        <strong>Tools Used:</strong> ${project.tools}<br>
        <strong>Project Link:</strong> <a href="${project.link}" target="_blank">${project.link}</a>
      `;

      li.insertAdjacentElement("afterend", detailDiv);
      shownDetails[index] = detailDiv;
    }
  }

// Live email feedback on blur (when user leaves the field)
document.getElementById('email').addEventListener('blur', function() {
    const email = this.value;
    const feedback = document.getElementById('email-feedback');
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.length === 0) {
        feedback.textContent = 'Email is required';
        feedback.style.color = 'red';
    } else if (!pattern.test(email)) {
        feedback.textContent = 'Invalid email format';
        feedback.style.color = 'red';
    } else {
        feedback.textContent = '';
    }
});

// Show "Valid email!" only while typing and valid
document.getElementById('email').addEventListener('input', function() {
    const email = this.value;
    const feedback = document.getElementById('email-feedback');
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.length === 0) {
        feedback.textContent = '';
    } else if (!pattern.test(email)) {
        feedback.textContent = 'Invalid email format';
        feedback.style.color = 'red';
    } else {
        feedback.textContent = 'Valid email!';
        feedback.style.color = 'green';
    }
});

