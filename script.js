document.addEventListener('DOMContentLoaded', () => {
  // --- Interactive Demo Console ---
  const consoleInput = document.getElementById('console-input');
  const consoleOutput = document.getElementById('console-output');
  const demoBtns = document.querySelectorAll('.demo-btn');

  const demoData = {
    automate: {
      command: 'aether workflow --trigger="daily-triage" --notify="slack"',
      output: `[System] Triggering triage workflow...
[Success] Analyzed 142 inbox items.
[Action] Categorized: 12 urgent, 85 backlog, 45 spam.
[Action] Scheduled 3 priority calls based on calendar availability.
[AetherAI] Digest sent to #productivity.`
    },
    analyze: {
      command: 'aether productivity --analyze-schedule --range="7d"',
      output: `{
  "status": "complete",
  "focus_score": "94/100 (+12%)",
  "time_saved": "3.5 hours/day",
  "key_bottleneck": "Context switching between 2 PM - 4 PM",
  "recommendation": "Block 'Focus Hours' during PM slump."
}`
    },
    summarize: {
      command: 'aether summarize --meetings --format="bullet-points"',
      output: `• Retrospective: Project Orion launch delayed to July 12.
• Core Action: Engineering team to resolve API auth latency.
• Assignee: @sarah to deploy hotfix by Friday EOD.
• Decided: Next sprint focus is entirely on reliability.`
    }
  };

  let typingTimeout;

  function typeCommand(key) {
    // Clear any active typing sequence
    clearTimeout(typingTimeout);
    consoleInput.textContent = '';
    consoleOutput.classList.remove('visible');
    consoleOutput.textContent = '';

    const data = demoData[key];
    if (!data) return;

    let index = 0;
    const txt = data.command;
    const speed = 40; // ms per char

    function typeChar() {
      if (index < txt.length) {
        consoleInput.textContent += txt.charAt(index);
        index++;
        typingTimeout = setTimeout(typeChar, speed);
      } else {
        // Typing done, show output after brief pause
        typingTimeout = setTimeout(() => {
          consoleOutput.textContent = data.output;
          consoleOutput.classList.add('visible');
        }, 300);
      }
    }

    typeChar();
  }

  // Set up button event listeners for demo console
  demoBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      demoBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const action = btn.getAttribute('data-action');
      typeCommand(action);
    });
  });

  // Start with default demo (automate)
  typeCommand('automate');

  // --- Pricing Toggle ---
  const billingCheckbox = document.getElementById('billing-toggle');
  const monthlyLabel = document.getElementById('billing-monthly');
  const yearlyLabel = document.getElementById('billing-yearly');
  
  const starterPrice = document.getElementById('price-starter');
  const proPrice = document.getElementById('price-pro');
  const starterPeriod = document.getElementById('period-starter');
  const proPeriod = document.getElementById('period-pro');

  function updatePricing() {
    const isYearly = billingCheckbox.checked;
    if (isYearly) {
      starterPrice.textContent = '$19';
      proPrice.textContent = '$49';
      starterPeriod.textContent = '/mo billed yearly';
      proPeriod.textContent = '/mo billed yearly';
      yearlyLabel.classList.add('active');
      monthlyLabel.classList.remove('active');
    } else {
      starterPrice.textContent = '$29';
      proPrice.textContent = '$69';
      starterPeriod.textContent = '/mo';
      proPeriod.textContent = '/mo';
      monthlyLabel.classList.add('active');
      yearlyLabel.classList.remove('active');
    }
  }

  billingCheckbox.addEventListener('change', updatePricing);
  // Trigger update initially
  updatePricing();

  // --- Form Waitlist ---
  const waitlistForm = document.getElementById('waitlist-form');
  const formMessage = document.getElementById('form-message');
  const emailInput = document.getElementById('waitlist-email');

  waitlistForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    
    // Reset messages
    formMessage.classList.remove('success', 'error');
    formMessage.textContent = '';

    if (!email) {
      formMessage.textContent = 'Please enter a valid email address.';
      formMessage.classList.add('error');
      return;
    }

    // Basic regex validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      formMessage.textContent = 'Please enter a valid email address.';
      formMessage.classList.add('error');
      return;
    }

    // Success simulation
    formMessage.textContent = '🎉 Awesome! You have been added to the waitlist.';
    formMessage.classList.add('success');
    emailInput.value = '';
  });
});
