// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
      e.preventDefault();
          const target = document.querySelector(link.getAttribute("href"));
              if (target) {
                    target.scrollIntoView({ behavior: "smooth" });
                        }
                          });
                          });

                          // Auto-highlight active section (optional)
                          const sections = document.querySelectorAll("section[id]");
                          const observer = new IntersectionObserver(
                            entries => {
                                entries.forEach(entry => {
                                      if (entry.isIntersecting) {
                                              document
                                                        .querySelectorAll(".nav-link")
                                                                  .forEach(n => n.classList.remove("active"));
                                                                          const active = document.querySelector(
                                                                                    `.nav-link[href="#${entry.target.id}"]`
                                                                                            );
                                                                                                    if (active) active.classList.add("active");
                                                                                                          }
                                                                                                              });
                                                                                                                },
                                                                                                                  { threshold: 0.4 }
                                                                                                                  );

                                                                                                                  sections.forEach(section => observer.observe(section));