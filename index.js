export default async function handler(req, res) {

  const phone = req.query.phone

  const url = `https://devil-api.elementfx.com/api/num-info.php?key=DEVIL-M-YPCUH6&phone=${phone}`

  const response = await fetch(url)
  const data = await response.json()

  // remove original branding
  delete data.developer
  delete data.owner
  delete data.channel

  // add your branding
  data.owner = "nanhipari3008"

  res.status(200).json(data)

}