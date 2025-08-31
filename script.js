document.getElementById("appForm").addEventListener("submit", function(event){
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const className = document.getElementById("class").value.trim();
  const toWhom = document.getElementById("toWhom").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const reason = document.getElementById("reason").value.trim();

  const today = new Date().toLocaleDateString();

  const application = `
Date: ${today}

To,
The ${toWhom}

Subject: ${subject}

Respected Sir/Madam,

I, ${name} of class ${className}, would like to request for ${reason}.

Kindly grant me permission. I shall be very thankful to you.

Yours obediently,
${name}
Class: ${className}
  `;

  const outputDiv = document.getElementById("output");
  outputDiv.innerText = application;
});
