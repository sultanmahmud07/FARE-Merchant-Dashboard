import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';
import { FiEdit } from 'react-icons/fi';
import { FiCamera } from 'react-icons/fi';
import { MdLocationOn } from 'react-icons/md';
import SimpleImageSlider from "react-simple-image-slider";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import $ from "jquery";

const GalleryBanner = () => {

    const img_upload = () => {
        $('#upload_image').trigger('click')
       
    }


    const images = [
        { url: "https://imghotelrioquente.com.br/wp-content/uploads/2017/09/Fotos-do-IMG-Hotels-Rio-Quente-Hotel-em-Rio-Quente-104.jpg" },
        { url: "https://imghotelrioquente.com.br/wp-content/uploads/2017/09/Fotos-do-IMG-Hotels-Rio-Quente-Hotel-em-Rio-Quente-104.jpg" },
        { url: "https://imghotelrioquente.com.br/wp-content/uploads/2017/09/Fotos-do-IMG-Hotels-Rio-Quente-Hotel-em-Rio-Quente-104.jpg" },
        { url: "https://imghotelrioquente.com.br/wp-content/uploads/2017/09/Fotos-do-IMG-Hotels-Rio-Quente-Hotel-em-Rio-Quente-104.jpg" },

    ];
    return (
        <div className="">
            <div className="flex items-center justify-between mb-3">
                <div className='mt-3'>
                    <div className="flex items-center gap-3 ">
                        <div className='w-20   '><img src="https://us.123rf.com/450wm/ankreative/ankreative1703/ankreative170300076/74441069-k-logo-de-lettre-de-luxe-avec-texture-or-arrondi-et-%C3%A9tincelles.jpg?ver=6" alt="" /></div>
                        <h2 className='text-black font-bold capitalize text-4xl'>Hotel Regal Palace</h2>
                    </div>

                    {/* <p className="text-gray-500 my-2 flex items-center"><span className="font-bold text-blue-500"><MdLocationOn></MdLocationOn></span> <span>Hotel Regal Palace, Kolatoli, Jhilwanja, Cox's Bazar, Bangladesh</span></p> */}
                </div>
                <div className='text-end'>
                    <label htmlFor="my-modal-3" className='btn btn-outline btn-success btn-sm text-white' >Change Banner Image</label>

                </div>
            </div>
            <PhotoProvider
                speed={() => 800}
                easing={(type) => (type === 2 ? 'cubic-bezier(0.36, 0, 0.66, -0.56)' : 'cubic-bezier(0.34, 1.56, 0.64, 1)')}
            >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pb-8">
                    <div className="w-full">
                        <SimpleImageSlider
                            // width={600}
                            width="35%"
                            height="49%"
                            images={images}
                            showBullets={true}
                            showNavs={true}
                            autoPlay={false}
                            autoPlayDelay={2.0}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-3 gap-y-1">
                        <div className="relative">
                            <PhotoView src="https://dimg04.c-ctrip.com/images/0225i12000amfbh8zB289.jpg">
                                <img className='rounded-xl cursor-pointer' src="https://dimg04.c-ctrip.com/images/0225i12000amfbh8zB289.jpg" alt="" />
                            </PhotoView>
                            <span className='w-8 h-8 absolute text-xl mt-1  top-1 right-4 text-white font-bold'> <label htmlFor="my-modal-3" className='btn btn-outline btn-primary btn-sm cursor-pointer' ><FiEdit></FiEdit></label></span>
                        </div>
                        <div className="relative">
                        <PhotoView src="https://cdn1.goibibo.com/voy_ing/t_g/8ad948d097d511ebbafa0242ac110005.jfif">
                            <img className='rounded-xl cursor-pointer' src="https://cdn1.goibibo.com/voy_ing/t_g/8ad948d097d511ebbafa0242ac110005.jfif" alt="" />
                        </PhotoView>
                            <span className='w-8 h-8 absolute text-xl mt-1  top-1 right-4 text-white font-bold'> <label htmlFor="my-modal-3" className='btn btn-outline btn-primary btn-sm cursor-pointer' ><FiEdit></FiEdit></label></span>
                        </div>
                        <div className="relative">
                        <PhotoView src="https://media-cdn.tripadvisor.com/media/photo-m/1280/15/a4/9b/68/double-queen.jpg">
                            <img className='rounded-xl cursor-pointer' src="https://media-cdn.tripadvisor.com/media/photo-m/1280/15/a4/9b/68/double-queen.jpg" alt="" />
                        </PhotoView>
                            <span className='w-8 h-8 absolute text-xl mt-1  top-1 right-4 text-white font-bold'> <label htmlFor="my-modal-3" className='btn btn-outline btn-primary btn-sm cursor-pointer' ><FiEdit></FiEdit></label></span>
                        </div>
                        <div className="relative">
                        <PhotoView src="https://imghotelrioquente.com.br/wp-content/uploads/2017/09/Fotos-do-IMG-Hotels-Rio-Quente-Hotel-em-Rio-Quente-103.jpg">
                            <img className='rounded-xl cursor-pointer' src="https://imghotelrioquente.com.br/wp-content/uploads/2017/09/Fotos-do-IMG-Hotels-Rio-Quente-Hotel-em-Rio-Quente-103.jpg" alt="" />
                        </PhotoView>
                            <span className='w-8 h-8 absolute text-xl mt-1  top-1 right-4 text-white font-bold'> <label htmlFor="my-modal-3" className='btn btn-outline btn-primary btn-sm cursor-pointer' ><FiEdit></FiEdit></label></span>
                        </div>
                      
                       
                       
                    </div>
                </div>
            </PhotoProvider>




            {/* Put this part before </body> tag */}
            <input type="checkbox" id="my-modal-3" className="modal-toggle" />
            <div className="modal">
                <div className="modal-box relative">
                    <label htmlFor="my-modal-3" className="btn btn-sm btn-circle absolute right-2 top-2">✕</label>
                    <h3 className="text-lg font-bold">Upload image</h3>
                    <div>
                        <div className="image-upload-inner">
                            <div className="img-upload-border">
                                <div className="img-size-and-icon">
                                    {/* <p className={'imag-size-title'}>200 x 200</p> */}
                                    {/*<img src={img} className={'img-fluid'} alt=""/>*/}
                                    <div className="camera-icon " onClick={img_upload}>
                                        {/* <i className={'fas fa-camera camera-size'} /><FiCamera/> */}
                                        <p className={'imag-size-title'}>200 x 200</p>
                                        <input type={'File'} style={{ display: 'none' }} id={'upload_image'} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    )
}

export default GalleryBanner;