// insertTestCustomer.js
const { createClient } = require("./lib/supabase/server")

async function addTestCustomer() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("santa_locations")
    .insert([
      {
        customer_id: "75306c31-df41-429b-8566-db4349cea9e6",
        current_city: "North Pole",
        destination_city: "New York",
        latitude: 90,
        longitude: 135,
        progress_percentage: 0,
        status: "en_route",
      },
    ])

  console.log({ data, error })
}

addTestCustomer()
