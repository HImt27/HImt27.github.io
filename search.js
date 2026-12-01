//ALLOWS ACCESS TO DB
const supabaseClient = window.supabase.createClient('https://jlewbnvfqaohvgipswbo.supabase.co', 'sb_publishable_XwXM-Uzaife7dzW262zdKA_TNsUN9GQ');

//SEARCH FUNCTION
async function searchData() {
    let term = document.getElementById("search").value;
    let query = '%' + term + '%';

    const { data, error } = await supabaseClient
        .from('Perfumes')
        .select('*')
        .ilike('name', query);

    if (error) {
        console.error('Error:', error.message);
    } else {
        console.log('Table Data:', data);
    }

    fillTable(data);
}
function fillTable(data) {
    table = document.getElementById("perfumes");

    for (let i = 1; i < table.rows.length; i++) {
        table.deleteRow(i);
    }
    for (let i = 0; i < data.length; i++) {
        let row = table.insertRow();
        row.insertCell(0).textContent = data[i].name;
        row.insertCell(1).textContent = data[i].description;
        row.insertCell(2).textContent = "$" + data[i].price;
        row.insertCell(3).innerHTML = '<button type=button id=' + data[i].id + " onclick=addCart() class='wp-block-search__button wp-element-button'>Add</button>"

    }

}

async function addCart() {
    const { data, error } = await supabaseClient
        .from('CartData')
        .insert([
            { id: '', perf_id: '' },
        ])
        .ilike('name', query);

    if (error) {
        console.error('Error:', error.message);
    } else {
        console.log('Table Data:', data);
    }

}
