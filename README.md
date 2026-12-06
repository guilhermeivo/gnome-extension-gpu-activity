# Gnome Shell GPU Activity

> A GNOME Shell extension[^1] that adds an indicator to the top bar showing whether your GPU is active.

<table align="center">
  <tr>
    <td align="center">
      <img src="icons/active-icon.svg" width="200"><br>
      GPU Active
    </td>
    <td align="center">
      <img src="icons/suspended-icon.svg" width="200"><br>
      GPU Suspended
    </td>
    <td align="center">
      <img src="icons/unknown-icon.svg" width="200"><br>
      Unknown state
    </td>
  </tr>
</table>

On laptops with a dedicated GPU, it isn't always obvious when the card is powered on, which affects battery life, temperature and fan noise. This extension keeps that information in view, with an icon that changes according to the GPU state.

The idea was inspired by the GPU indicators in NVIDIA's software for Windows (such as NVIDIA Optimus), which let users know when the dedicated GPU was in use, and by the hardware component icons NVIDIA used in those programs. The original icons were created by designer [Krystal Higgins](https://www.kryshiggins.com/nvidia-component-icons/) and are © NVIDIA. **None of them are used, copied or redistributed in this repository**. All icons in this project were drawn from scratch and are licensed together with the rest of the code.

## License

This project's source code is licensed under the **GNU General Public License v3.0 or later**. See the [COPYING](COPYING) file for the full text.

The assets inside the [`icons/`](icons/) directory are licensed under the **Creative Commons Attribution-ShareAlike 4.0 International (CC-BY-SA-4.0)** license. See [icons/LICENSE](icons/LICENSE) for details.

## Disclaimer

This project is independent and is **not affiliated with, sponsored by or endorsed by** NVIDIA Corporation, AMD, Intel or any other hardware manufacturer. NVIDIA and all other names and trademarks mentioned belong to their respective owners and are used for identification and context only.

[^1]: https://gjs.guide/
