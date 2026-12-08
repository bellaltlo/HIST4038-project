var wms_layers = [];


        var lyr_OpenStreetMapStandardakaMapnik_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap Standard aka Mapnik',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_mosquesandtemples_1 = new ol.format.GeoJSON();
var features_mosquesandtemples_1 = format_mosquesandtemples_1.readFeatures(json_mosquesandtemples_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mosquesandtemples_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mosquesandtemples_1.addFeatures(features_mosquesandtemples_1);
var lyr_mosquesandtemples_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mosquesandtemples_1, 
                style: style_mosquesandtemples_1,
                popuplayertitle: 'mosques and temples',
                interactive: true,
    title: 'mosques and temples<br />\
    <img src="styles/legend/mosquesandtemples_1_0.png" /> Islamic<br />\
    <img src="styles/legend/mosquesandtemples_1_1.png" /> Sikhism<br />\
    <img src="styles/legend/mosquesandtemples_1_2.png" /> Hinduism<br />\
    <img src="styles/legend/mosquesandtemples_1_3.png" /> Parsi<br />\
    <img src="styles/legend/mosquesandtemples_1_4.png" /> Jainism<br />' });

lyr_OpenStreetMapStandardakaMapnik_0.setVisible(true);lyr_mosquesandtemples_1.setVisible(true);
var layersList = [lyr_OpenStreetMapStandardakaMapnik_0,lyr_mosquesandtemples_1];
lyr_mosquesandtemples_1.set('fieldAliases', {'ogc_fid': 'ogc_fid', 'name': 'name', 'date in': 'date in', 'from': 'from', 'date out': 'date out', 'to': 'to', 'street': 'street', 'street no': 'street no', 'type': 'type', 'website': 'website', 'photo': 'photo', 'photo source': 'photo source', 'relevant newspaper article': 'relevant newspaper article', 'newspaper source': 'newspaper source', 'notes': 'notes', 'further sources': 'further sources', });
lyr_mosquesandtemples_1.set('fieldImages', {'ogc_fid': 'TextEdit', 'name': 'TextEdit', 'date in': 'DateTime', 'from': 'Range', 'date out': 'DateTime', 'to': 'Range', 'street': 'TextEdit', 'street no': 'TextEdit', 'type': 'ValueMap', 'website': 'TextEdit', 'photo': 'ExternalResource', 'photo source': 'TextEdit', 'relevant newspaper article': 'ExternalResource', 'newspaper source': 'TextEdit', 'notes': 'TextEdit', 'further sources': 'TextEdit', });
lyr_mosquesandtemples_1.set('fieldLabels', {'ogc_fid': 'hidden field', 'name': 'inline label - always visible', 'date in': 'inline label - visible with data', 'from': 'inline label - visible with data', 'date out': 'inline label - visible with data', 'to': 'inline label - visible with data', 'street': 'inline label - visible with data', 'street no': 'inline label - visible with data', 'type': 'inline label - visible with data', 'website': 'inline label - visible with data', 'photo': 'inline label - visible with data', 'photo source': 'inline label - visible with data', 'relevant newspaper article': 'inline label - visible with data', 'newspaper source': 'inline label - visible with data', 'notes': 'inline label - visible with data', 'further sources': 'inline label - visible with data', });
lyr_mosquesandtemples_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});