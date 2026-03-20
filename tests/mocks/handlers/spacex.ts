import { http, HttpResponse } from 'msw'

export const spaceXHandlers = [
  http.post('https://api.spacexdata.com/v5/launches/query', () => {
    return HttpResponse.json({
      docs: [
        {
          "fairings": {
            "reused": false,
            "recovery_attempt": false,
            "recovered": false,
            "ships": []
          },
          "links": {
            "patch": {
              "small": "https://images2.imgbox.com/94/f2/NN6Ph45r_o.png",
              "large": "https://images2.imgbox.com/5b/02/QcxHUb5V_o.png"
            },
            "reddit": {
              "campaign": null,
              "launch": null,
              "media": null,
              "recovery": null
            },
            "flickr": {
              "small": [],
              "original": []
            },
            "presskit": null,
            "webcast": "https://www.youtube.com/watch?v=0a_00nJ_Y88",
            "youtube_id": "0a_00nJ_Y88",
            "article": "https://www.space.com/2196-spacex-inaugural-falcon-1-rocket-lost-launch.html",
            "wikipedia": "https://en.wikipedia.org/wiki/DemoSat"
          },
          "static_fire_date_utc": "2006-03-17T00:00:00.000Z",
          "static_fire_date_unix": 1142553600,
          "net": false,
          "window": 0,
          "rocket": {
            "name": "Falcon 1",
            "id": "5e9d0d95eda69955f709d1eb"
          },
          "success": false,
          "failures": [
            {
              "time": 33,
              "altitude": null,
              "reason": "merlin engine failure"
            }
          ],
          "details": "Engine failure at 33 seconds and loss of vehicle",
          "crew": [],
          "ships": [],
          "capsules": [],
          "payloads": [
            "5eb0e4b5b6c3bb0006eeb1e1"
          ],
          "launchpad": "5e9e4502f5090995de566f86",
          "flight_number": 1,
          "name": "FalconSat",
          "date_utc": "2006-03-24T22:30:00.000Z",
          "date_unix": 1143239400,
          "date_local": "2006-03-25T10:30:00+12:00",
          "date_precision": "hour",
          "upcoming": false,
          "cores": [
            {
              "core": "5e9e289df35918033d3b2623",
              "flight": 1,
              "gridfins": false,
              "legs": false,
              "reused": false,
              "landing_attempt": false,
              "landing_success": null,
              "landing_type": null,
              "landpad": null
            }
          ],
          "auto_update": true,
          "tbd": false,
          "launch_library_id": null,
          "id": "5eb87cd9ffd86e000604b32a"
        },
        {
          "fairings": null,
          "links": {
            "patch": {
              "small": "https://images2.imgbox.com/ee/85/dtsbOs0E_o.png",
              "large": "https://images2.imgbox.com/9c/f7/BNIV5kBE_o.png"
            },
            "reddit": {
              "campaign": "https://www.reddit.com/r/spacex/comments/6mrga2/crs12_launch_campaign_thread/",
              "launch": "https://www.reddit.com/r/spacex/comments/6tfcio/welcome_to_the_rspacex_crs12_official_launch/",
              "media": "https://www.reddit.com/r/spacex/comments/6th2nf/rspacex_crs12_media_thread_videos_images_gifs/",
              "recovery": null
            },
            "flickr": {
              "small": [],
              "original": [
                "https://farm5.staticflickr.com/4352/36438808381_733603843d_o.jpg",
                "https://farm5.staticflickr.com/4434/35760634184_f75457493b_o.jpg",
                "https://farm5.staticflickr.com/4418/35741466074_327e9d0a80_o.jpg",
                "https://farm5.staticflickr.com/4414/35741465934_db82541cf3_o.jpg",
                "https://farm5.staticflickr.com/4384/35741465854_e264864537_o.jpg",
                "https://farm5.staticflickr.com/4333/35741465714_d0a8800533_o.jpg",
                "https://farm5.staticflickr.com/4397/35741465464_1d49cc1cae_o.jpg",
                "https://farm5.staticflickr.com/4354/35762350653_d94b2b5b07_o.jpg",
                "https://farm5.staticflickr.com/4353/36571921725_2a0be4ec58_o.jpg"
              ]
            },
            "presskit": "http://www.spacex.com/sites/spacex/files/crs12presskit.pdf",
            "webcast": "https://www.youtube.com/watch?v=vLxWsYx8dbo",
            "youtube_id": "vLxWsYx8dbo",
            "article": "https://spaceflightnow.com/2017/08/17/photos-falcon-9-rocket-soars-into-space-lands-back-at-cape-canaveral/",
            "wikipedia": "https://en.wikipedia.org/wiki/SpaceX_CRS-12"
          },
          "static_fire_date_utc": "2017-08-10T13:10:00.000Z",
          "static_fire_date_unix": 1502370600,
          "net": false,
          "window": 0,
          "rocket": {
            "name": "Falcon 9",
            "id": "5e9d0d95eda69973a809d1ec"
          },
          "success": true,
          "failures": [],
          "details": "Dragon is expected to carry 2,349 kg (5,179 lb) of pressurized mass and 961 kg (2,119 lb) unpressurized. The external payload manifested for this flight is the CREAM cosmic-ray detector. First flight of the Falcon 9 Block 4 upgrade. Last flight of a newly-built Dragon capsule; further missions will use refurbished spacecraft.",
          "crew": [],
          "ships": [
            "5ea6ed30080df4000697c912"
          ],
          "capsules": [
            "5e9e2c5cf3591869b63b2670"
          ],
          "payloads": [
            "5eb0e4c4b6c3bb0006eeb212"
          ],
          "launchpad": "5e9e4502f509094188566f88",
          "flight_number": 45,
          "name": "CRS-12",
          "date_utc": "2017-08-14T16:31:00.000Z",
          "date_unix": 1502728260,
          "date_local": "2017-08-14T12:31:00-04:00",
          "date_precision": "hour",
          "upcoming": false,
          "cores": [
            {
              "core": "5e9e28a4f3591884ee3b264d",
              "flight": 1,
              "gridfins": true,
              "legs": true,
              "reused": false,
              "landing_attempt": true,
              "landing_success": true,
              "landing_type": "RTLS",
              "landpad": "5e9e3032383ecb267a34e7c7"
            }
          ],
          "auto_update": true,
          "tbd": false,
          "launch_library_id": null,
          "id": "5eb87d07ffd86e000604b356"
        }
      ]
    })
  }),
]
