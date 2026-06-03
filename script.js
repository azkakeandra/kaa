function aktifkan(box){

    document.querySelectorAll('.skill-box')
    .forEach(item => item.classList.remove('active'));

    box.classList.add('active');

}