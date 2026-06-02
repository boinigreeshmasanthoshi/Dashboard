// Line Chart

new Chart(document.getElementById("lineChart"),{
type:"line",
data:{
labels:["Jan","Feb","Mar","Apr","May","Jun"],
datasets:[{
label:"Revenue",
data:[12,19,15,25,30,40],
borderWidth:3,
fill:false
}]
}
});

// Pie Chart

new Chart(document.getElementById("pieChart"),{
type:"doughnut",
data:{
labels:["Online","Store","Wholesale"],
datasets:[{
data:[45,35,20]
}]
}
});