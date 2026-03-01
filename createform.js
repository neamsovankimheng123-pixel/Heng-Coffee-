let selectedRole = 'customer';

// មុខងារប្តូរអតិថិជន និងបុគ្គលិក
function selectRole(role) {
    selectedRole = role;
    const slider = document.getElementById('slider');
    const btnCustomer = document.getElementById('role-customer');
    const btnStaff = document.getElementById('role-staff');

    if (role === 'customer') {
        slider.style.left = '6px';
        btnCustomer.classList.add('active');
        btnStaff.classList.remove('active');
    } else {
        slider.style.left = 'calc(50%)';
        btnStaff.classList.add('active');
        btnCustomer.classList.remove('active');
    }
}

// មុខងារពេលចុចប៊ូតុង Login
document.getElementById('mainLoginForm').onsubmit = function(e) {
    e.preventDefault();
    const name = document.getElementById('username').value;
    
    if (selectedRole === 'customer') {
        alert("ជម្រាបសួរលោក " + name + "! សូមរីករាយជាមួយម៉ឺនុយកាហ្វេរបស់យើង។");
        // បន្ថែមកូដនាំទៅទំព័រ Menu នៅទីនេះ
    } else {
        alert("ស្វាគមន៍បុគ្គលិក " + name + "! ចូលទៅពិនិត្យស្តុកទំនិញ។");
        // បន្ថែមកូដនាំទៅទំព័រ Stock នៅទីនេះ
    }
};