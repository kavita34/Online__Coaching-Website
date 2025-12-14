 function toggleDropdown() {
      document.getElementById("myDropdown").classList.toggle("show");
    }

    // ✅ Mobile submenu toggle
    document.addEventListener("DOMContentLoaded", () => {
      const submenuLinks = document.querySelectorAll(".submenu > a");

      submenuLinks.forEach(link => {
        link.addEventListener("click", (e) => {
          const isMobile = window.innerWidth <= 768;
          if (isMobile) {
            e.preventDefault();
            const submenu = link.parentElement;
            submenu.classList.toggle("active");
          }
        });
      });
    });

    // Close the dropdown if clicked outside
    window.onclick = function(event) {
      if (!event.target.matches('.dropbtn')) {
        var dropdowns = document.getElementsByClassName("dropdown-content");
        for (var i = 0; i < dropdowns.length; i++) {
          var openDropdown = dropdowns[i];
          if (openDropdown.classList.contains('show')) {
            openDropdown.classList.remove('show');
          }
        }
      }
    }