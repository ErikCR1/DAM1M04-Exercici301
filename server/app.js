const express = require('express')
const path = require('path')
const hbs = require('hbs')
const app = express()
// Paths
const publicPath = path.join(__dirname, '../public')
const viewsPath = path.join(__dirname, 'views')
const partialsPath = path.join(viewsPath, 'partials')
// Config
app.use(express.static(publicPath))
app.set('view engine', 'hbs')
app.set('views', viewsPath)
hbs.registerPartials(partialsPath)
// Helper lte
hbs.registerHelper('lte', (a, b) => a <= b)
// JSON
const site = require('./data/site.json')
const cities = require('./data/cities.json')
const countries = require('./data/countries.json')
// RUTA /
app.get('/', (req, res) => {
 res.render('index', site)
})
// RUTA /informe
app.get('/informe', (req, res) => {
 res.render('informe', {
 ...site,
 cities: cities.cities,
 countries: countries.countries,
 limit: 800000
 })
})
app.listen(3000, () => {
 console.log('Servidor a http://localhost:3000')
})