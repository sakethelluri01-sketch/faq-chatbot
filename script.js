const faqs = [
  {
    keywords: ["cloud", "cloud computing"],
    answer: "Cloud computing is the delivery of computing services like storage, servers, databases, networking, and software over the internet."
  },
  {
    keywords: ["iaas", "infrastructure as a service"],
    answer: "IaaS means Infrastructure as a Service. It provides virtual machines, storage, and networking through the internet. Example: Amazon EC2."
  },
  {
    keywords: ["paas", "platform as a service"],
    answer: "PaaS means Platform as a Service. It provides a platform to develop, test, and deploy applications without managing servers."
  },
  {
    keywords: ["saas", "software as a service"],
    answer: "SaaS means Software as a Service. It allows users to use software through the internet without installing it. Example: Gmail, Google Docs."
  },
  {
    keywords: ["aws", "amazon web services"],
    answer: "AWS stands for Amazon Web Services. It is a cloud platform that provides services like EC2, S3, RDS, Lambda, and more."
  },
  {
    keywords: ["ec2"],
    answer: "EC2 stands for Elastic Compute Cloud. It allows users to create and run virtual servers in the cloud."
  },
  {
    keywords: ["s3"],
    answer: "S3 stands for Simple Storage Service. It is used to store files, images, videos, backups, and other objects in the cloud."
  },
  {
    keywords: ["benefits", "advantages"],
    answer: "The benefits of cloud computing are cost saving, scalability, flexibility, reliability, backup, and access from anywhere."
  }
];

function sendMessage() {
  const input = document.getElementById("userInput");
  const userText = input.value.trim();

  if (userText === "") {
    return;
  }

  addMessage(userText, "user-message");

  const botReply = getBotReply(userText);
  setTimeout(() => {
    addMessage(botReply, "bot-message");
  }, 500);

  input.value = "";
}

function getBotReply(question) {
  const lowerQuestion = question.toLowerCase();

  for (let faq of faqs) {
    for (let keyword of faq.keywords) {
      if (lowerQuestion.includes(keyword)) {
        return faq.answer;
      }
    }
  }

  return "Sorry, I don't have an answer for that. Try asking about Cloud Computing, IaaS, PaaS, SaaS, AWS, EC2, or S3.";
}

function addMessage(message, className) {
  const chatBox = document.getElementById("chatBox");

  const messageDiv = document.createElement("div");
  messageDiv.className = className;
  messageDiv.innerText = message;

  chatBox.appendChild(messageDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function quickQuestion(question) {
  document.getElementById("userInput").value = question;
  sendMessage();
}

document.getElementById("userInput").addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    sendMessage();
  }
});