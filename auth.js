// FishIt - Authentication Functions

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    if (email.endsWith('.ac.id') || email.endsWith('.edu')) {
        state.isLoggedIn = true;
        state.userEmail = email;
        document.getElementById('user-name').innerText = email.split('@')[0];
        document.getElementById('total-items-count').innerText = items.length;
        Swal.fire({ 
            icon: 'success', 
            title: 'Berhasil Masuk!', 
            confirmButtonColor: '#EA580C', 
            timer: 1500, 
            showConfirmButton: false 
        }).then(() => { 
            navigateTo('dashboard'); 
            state.currentPage = 1; 
            renderDashboard(); 
        });
    } else {
        Swal.fire({ 
            icon: 'error', 
            title: 'Akses Ditolak', 
            text: 'Gunakan email mahasiswa (.ac.id)', 
            confirmButtonColor: '#EA580C' 
        });
    }
}

function handleLogout() {
    Swal.fire({ 
        title: 'Keluar?', 
        icon: 'warning', 
        showCancelButton: true, 
        confirmButtonColor: '#EA580C', 
        cancelButtonColor: '#d33', 
        confirmButtonText: 'Ya' 
    }).then((result) => {
        if (result.isConfirmed) { 
            state.isLoggedIn = false; 
            state.cart = []; 
            state.userEmail = ''; 
            navigateTo('landing'); 
        }
    });
}
